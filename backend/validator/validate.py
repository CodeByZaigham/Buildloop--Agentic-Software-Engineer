import ast
import json
import os
import shutil
import subprocess
import sys
import tempfile
import py_compile
from typing import Dict, List


# Ruff rule set kept intentionally small: this is a linter check, not a
# full static-analysis suite.
#   F401    unused-import
#   E722    bare-except        ("except:")
#   BLE001  blind-except        ("except Exception:")
RUFF_SELECT = "F401,E722,BLE001"


def validate_project(files: Dict[str, str], auto_fix: bool = True) -> dict:
     """
     Validates a generated project's files for:
          1. Python syntax correctness (actual compilation)
          2. Unresolved imports (not stdlib, not local, not in requirements.txt)
          3. Lint issues via Ruff: unused imports and unhandled/blind exceptions

     If auto_fix is True (default), mechanically-safe issues (currently:
     unused imports) are fixed automatically via `ruff check --fix` before
     anything is reported. The corrected file contents are returned under
     "files" so the caller can persist them - this is the only case where
     the project moves forward without ever involving an LLM.

     Bare-except / blind-except issues are reported but NOT auto-fixed:
     deciding what exception to actually catch requires judgment Ruff can't
     safely make on its own.

     This is intentionally a compile + lint check, not a full test suite -
     it tells us the code is well-formed and reasonably clean, not that it
     behaves correctly.
     """
     syntax_errors = []
     unresolved_imports = []
     lint_issues = []
     fixed_files = dict(files)

     # ---- 1. Write files to a temp dir so py_compile/ruff can run on real paths ----
     with tempfile.TemporaryDirectory() as tmp_dir:
          written_paths = {}
          for rel_path, content in files.items():
               full_path = os.path.join(tmp_dir, rel_path)
               os.makedirs(os.path.dirname(full_path), exist_ok=True)
               with open(full_path, "w", encoding="utf-8") as f:
                    f.write(content)
               written_paths[rel_path] = full_path

          # ---- 2. Auto-fix mechanically-safe issues (unused imports), then
          #         read back whatever Ruff changed on disk ----
          if auto_fix:
               _run_ruff_fix(tmp_dir)
               for rel_path, full_path in written_paths.items():
                    if not rel_path.endswith(".py") or not os.path.exists(full_path):
                         continue
                    with open(full_path, "r", encoding="utf-8") as f:
                         fixed_files[rel_path] = f.read()

          # ---- 3. Syntax check every .py file (post auto-fix) ----
          for rel_path, full_path in written_paths.items():
               if not rel_path.endswith(".py"):
                    continue
               try:
                    py_compile.compile(full_path, doraise=True)
               except py_compile.PyCompileError as e:
                    syntax_errors.append({
                         "file": rel_path,
                         "error": str(e.exc_value)
                    })
               except SyntaxError as e:
                    syntax_errors.append({
                         "file": rel_path,
                         "error": f"{e.msg} (line {e.lineno})"
                    })

          # ---- 4. Lint check for whatever auto-fix couldn't/shouldn't fix ----
          lint_issues = _run_ruff_check(tmp_dir)

     # ---- 5. Build set of local modules/packages from the (fixed) file dict ----
     local_modules = _extract_local_modules(fixed_files)

     # ---- 6. Get stdlib module names ----
     stdlib_modules = _get_stdlib_modules()

     # ---- 7. Parse requirements.txt for declared third-party packages ----
     requirements = _parse_requirements(fixed_files.get("requirements.txt", ""))

     # ---- 8. Check imports in each (fixed) .py file ----
     for rel_path, content in fixed_files.items():
          if not rel_path.endswith(".py"):
               continue
          try:
               tree = ast.parse(content, filename=rel_path)
          except SyntaxError:
               continue 

          imports = _extract_imports(tree)

          for imp in imports:
               top_level = imp.split(".")[0]

               if top_level in stdlib_modules:
                    continue
               if top_level in local_modules:
                    continue
               if _normalize(top_level) in requirements:
                    continue

               unresolved_imports.append({
                    "file": rel_path,
                    "import": imp
               })

     valid = not syntax_errors and not unresolved_imports and not lint_issues

     return {
          "valid": valid,
          "syntax_errors": syntax_errors,
          "unresolved_imports": unresolved_imports,
          "lint_issues": lint_issues,
          "files": fixed_files,
     }


def _run_ruff_fix(tmp_dir: str) -> None:
     """
     Runs `ruff check --fix` in place against the written-out project.
     Only rules that are safely auto-fixable end up changing anything - in
     our selected rule set that's F401 (unused-import); E722/BLE001 need a
     human/writer decision about what to actually catch, so Ruff leaves
     them alone even with --fix.
     """
     if shutil.which("ruff") is None:
          return
     try:
          subprocess.run(
               [
                    "ruff", "check", tmp_dir,
                    "--select", RUFF_SELECT,
                    "--fix",
                    "--no-cache",
               ],
               capture_output=True,
               text=True,
               timeout=60,
          )
     except (subprocess.SubprocessError, OSError) as e:
          print(f"[validator] ruff --fix failed to run - continuing without auto-fix: {e}")


def _run_ruff_check(tmp_dir: str) -> List[dict]:
     """
     Runs Ruff (read-only) against the written-out project and returns a
     short, normalized list of remaining issues. Only flags unused imports
     and unhandled/blind exceptions (see RUFF_SELECT) - not a general style
     linter.

     If Ruff isn't installed in the current environment, the check is
     skipped rather than failing the whole review (syntax/import checks
     above still run either way).
     """
     if shutil.which("ruff") is None:
          print("[validator] ruff not found on PATH - skipping lint check "
               "(run `pip install ruff` to enable it).")
          return []

     try:
          result = subprocess.run(
               [
                    "ruff", "check", tmp_dir,
                    "--select", RUFF_SELECT,
                    "--output-format", "json",
                    "--no-cache",
               ],
               capture_output=True,
               text=True,
               timeout=60,
          )
     except (subprocess.SubprocessError, OSError) as e:
          print(f"[validator] ruff failed to run - skipping lint check: {e}")
          return []

     if not result.stdout.strip():
          return []

     try:
          diagnostics = json.loads(result.stdout)
     except json.JSONDecodeError:
          print(f"[validator] could not parse ruff output - skipping lint check: {result.stdout[:200]}")
          return []

     issues = []
     for d in diagnostics:
          rel_path = os.path.relpath(d.get("filename", ""), tmp_dir).replace("\\", "/")
          issues.append({
               "file": rel_path,
               "line": d.get("location", {}).get("row"),
               "code": d.get("code"),
               "message": d.get("message"),
          })
     return issues


def _extract_imports(tree: ast.AST) -> List[str]:
     imports = []
     for node in ast.walk(tree):
          if isinstance(node, ast.Import):
               for alias in node.names:
                    imports.append(alias.name)
          elif isinstance(node, ast.ImportFrom):
               if node.level and node.level > 0:
                    continue  # relative import (e.g. "from . import models") -> local
               if node.module:
                    imports.append(node.module)
     return imports


def _extract_local_modules(files: Dict[str, str]) -> set:
     """
     Builds a set of importable top-level names from the project's own
     file structure, e.g. app/main.py -> "app"; app/api/todos.py -> "app".
     """
     local = set()
     for rel_path in files.keys():
          parts = rel_path.replace("\\", "/").split("/")
          if parts:
               top = parts[0]
               top = top[:-3] if top.endswith(".py") else top
               local.add(top)
     return local


def _get_stdlib_modules() -> set:
     if hasattr(sys, "stdlib_module_names"): 
          return set(sys.stdlib_module_names)

     import sysconfig
     stdlib_dir = sysconfig.get_path("stdlib")
     modules = set()
     for name in os.listdir(stdlib_dir):
          if name.startswith("_"):
               continue
          if name.endswith(".py"):
               modules.add(name[:-3])
          elif os.path.isdir(os.path.join(stdlib_dir, name)):
               modules.add(name)
     return modules


def _parse_requirements(requirements_txt: str) -> set:
     packages = set()
     for line in requirements_txt.splitlines():
          line = line.strip()
          if not line or line.startswith("#"):
               continue
          # strip version specifiers: fastapi==0.110.0 -> fastapi
          for sep in ["==", ">=", "<=", ">", "<", "~=", "!="]:
               if sep in line:
                    line = line.split(sep)[0]
                    break
          packages.add(_normalize(line))
     return packages


def _normalize(name: str) -> str:
     # pip package names vs import names sometimes differ (e.g. python-dotenv -> dotenv)
     return name.strip().lower().replace("-", "_")