import shutil
import os

from config import settings


def zip_project(base_dir: str = str(settings.BASE_DIR), output_path: str = None, cleanup: bool = True) -> str:
     """
     Zips the given project folder and returns the path to the created zip file.

     If cleanup is True (default), the raw project folder (base_dir) is
     deleted once it has been zipped, leaving only the .zip file behind.
     """
     base_dir = base_dir.rstrip("/\\")  # remove trailing slash if present

     if not os.path.isdir(base_dir):
          raise FileNotFoundError(f"Folder not found: {base_dir}")

     if output_path is None:
          output_path = base_dir  # e.g. "BACKEND" -> "BACKEND.zip"

     zip_path = shutil.make_archive(
          base_name=output_path,   # output file name without extension
          format="zip",
          root_dir=os.path.dirname(base_dir) or ".",   # parent dir to zip from
          base_dir=os.path.basename(base_dir)           # folder to include in the zip
     )

     if cleanup:
          shutil.rmtree(base_dir, ignore_errors=True)

     return zip_path