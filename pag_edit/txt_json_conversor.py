import json
import tkinter as tk
from tkinter import filedialog
from pathlib import Path

# Expected robot attributes
EXPECTED_ATTRIBUTES = [
    "id",
    "name",
    "category",
    "weight",
    "year",
    "description",
    "features",
    "achievements"
]

# Hide tkinter window
root = tk.Tk()
root.withdraw()

# Select TXT file
txt_file = filedialog.askopenfilename(
    title="Select Robot TXT File",
    filetypes=[("Text Files", "*.txt")]
)

if not txt_file:
    print("No file selected.")
    exit()

robots = []
current_robot = {}

# Read TXT file
with open(txt_file, "r", encoding="utf-8") as file:
    lines = file.readlines()

for line in lines:
    line = line.strip()

    # Ignore comments
    if line.startswith("#"):
        continue

    # Empty line = end of record
    if not line:
        if current_robot:
            robots.append(current_robot)
            current_robot = {}
        continue

    # Parse key=value
    if "=" in line:
        key, value = line.split("=", 1)

        key = key.strip()
        value = value.strip()

        # Handle ID as integer
        if key == "id":
            current_robot[key] = int(value)

        # Handle array attributes
        elif key in ["features", "achievements"]:
            if value.startswith("[") and value.endswith("]"):
                value = value[1:-1]

                items = [
                    item.strip()
                    for item in value.split(",")
                    if item.strip()
                ]

                current_robot[key] = items

        # Handle normal strings
        else:
            if value.startswith('"') and value.endswith('"'):
                value = value[1:-1]

            current_robot[key] = value

# Add last robot if needed
if current_robot:
    robots.append(current_robot)

# Create JSON output path
json_file = "./Certificadora_2/project/src/app/components/robots.json"

# Save JSON
with open(json_file, "w", encoding="utf-8") as file:
    json.dump(robots, file, indent=4, ensure_ascii=False)

print(f"JSON file created: {json_file}")
