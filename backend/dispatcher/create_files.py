import os

from config import settings

BASE_DIR = str(settings.BASE_DIR)

def create_structure(files: dict, base_dir: str = BASE_DIR) -> bool:
     """
     Creates a project folder structure from a dictionary of
     {relative_file_path: file_content} pairs.
     """
     try:
          for rel_path, content in files.items():
               full_path = os.path.join(base_dir, rel_path)

               # create parent directories if they don't exist
               os.makedirs(os.path.dirname(full_path), exist_ok=True)

               with open(full_path, "w", encoding="utf-8") as f:
                    f.write(content)

          return True
     except Exception as e:
          print(f"Error creating project structure: {e}")
          return False