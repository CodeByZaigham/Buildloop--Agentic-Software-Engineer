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
