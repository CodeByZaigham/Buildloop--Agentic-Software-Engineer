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
