"""Slice existing CSS-pixel full-page PNGs; no browser viewport clipping."""
import json
import math
from pathlib import Path
from PIL import Image

def slice_page(root, entry):
    with Image.open(root / entry["screenshot"]) as image:
        b = entry["articleBounds"]
        left = max(0, math.floor(b["x"]))
        top = max(0, math.floor(b["y"]))
        right = min(image.width, math.ceil(b["x"] + b["width"]))
        bottom = min(image.height, math.ceil(b["y"] + b["height"]))
        if right <= left or bottom <= top:
            raise ValueError(f"Empty article crop: {entry['url']}")
        sections = []
        for index, y in enumerate(range(top, bottom, 1100), 1):
            end = min(y + 1200, bottom)
            name = f"{Path(entry['screenshot']).stem}-section-{index:02d}.png"
            image.crop((left, y, right, end)).save(root / name)
            sections.append({"file": name, "y": y, "height": end-y, "width": right-left})
            if end == bottom:
                break
        return sections

def main():
    root = Path("presentation-review")
    manifest = root / "manifest.json"
    data = json.loads(manifest.read_text())
    for entry in data["pages"]:
        entry["sections"] = slice_page(root, entry)
    manifest.write_text(json.dumps(data, indent=2) + "\n")
    print(f"Captured {sum(len(e['sections']) for e in data['pages'])} sections across {len(data['pages'])} screenshots")

if __name__ == "__main__":
    main()
