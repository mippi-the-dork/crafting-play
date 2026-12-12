"""Slice existing CSS-pixel full-page PNGs; no browser viewport clipping."""
import json
import math
import shutil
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

def package_review(root, data, destination):
    """Group full-resolution section crops by discipline and viewport."""
    groups = {}
    for entry in data["pages"]:
        parts = Path(entry["note"]).parts
        discipline = parts[1] if len(parts) > 2 and parts[0] == "Game Design" else "Other"
        group = groups.setdefault(discipline, [])
        group.append(entry)
    index = []
    for number, (discipline, entries) in enumerate(sorted(groups.items()), 1):
        for width in sorted({entry["width"] for entry in entries}):
            pages = [entry for entry in entries if entry["width"] == width]
            folder = destination / f"{number:02d}-{width}"
            folder.mkdir(parents=True, exist_ok=True)
            for entry in pages:
                for section in entry["sections"]:
                    shutil.copy2(root / section["file"], folder / section["file"])
            # Keep source hashes, crop coordinates and review requirements.
            (folder / "manifest.json").write_text(json.dumps({
                "discipline": discipline, "width": width, "pages": pages,
                "caveat": "Section crops only; full-page images are in the complete archive. Manual inspection remains required."
            }, indent=2) + "\n")
            index.append({"folder": folder.name, "discipline": discipline,
                          "width": width, "pages": len(pages),
                          "sections": sum(len(e["sections"]) for e in pages)})
    destination.mkdir(parents=True, exist_ok=True)
    (destination / "index.json").write_text(json.dumps(index, indent=2) + "\n")
    return index

def main():
    root = Path("presentation-review")
    manifest = root / "manifest.json"
    data = json.loads(manifest.read_text())
    for entry in data["pages"]:
        entry["sections"] = slice_page(root, entry)
    manifest.write_text(json.dumps(data, indent=2) + "\n")
    package_review(root, data, Path("presentation-review-groups"))
    print(f"Captured {sum(len(e['sections']) for e in data['pages'])} sections across {len(data['pages'])} screenshots")

if __name__ == "__main__":
    main()
