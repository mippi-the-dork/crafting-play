import tempfile
import unittest
from pathlib import Path
from PIL import Image
from slice_presentation import slice_page, package_review
import json

class Slices(unittest.TestCase):
    def test_tall_page_and_clamped_bounds(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            Image.new("RGB", (390, 3100), "white").save(root / "test.png")
            sections = slice_page(root, {"screenshot":"test.png","url":"/test","articleBounds":{"x":-2,"y":100,"width":500,"height":4000}})
            self.assertEqual([s["y"] for s in sections], [100,1200,2300])
            self.assertEqual([s["height"] for s in sections], [1200,1200,800])
            self.assertEqual(sections[0]["width"],390)
            for section in sections:
                with Image.open(root / section["file"]) as image:
                    self.assertEqual(image.size,(390,section["height"]))
    def test_grouped_packages_preserve_evidence(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            entries = []
            for note, width, stem in [
                ("Game Design/Camera/One.md", 390, "a"),
                ("Game Design/Camera/One.md", 1440, "b"),
                ("Game Design/Math/Two.md", 390, "c"),
            ]:
                name = stem + ".png"
                Image.new("RGB", (10, 10), "white").save(root / name)
                entries.append({"note": note, "width": width, "sha256": stem * 64,
                                "screenshot": stem + "-full.png",
                                "sections": [{"file": name, "y": 0, "width": 10, "height": 10}]})
            destination = root / "groups"
            index = package_review(root, {"pages": entries}, destination)
            self.assertEqual(len(index), 3)
            self.assertEqual(sum(g["pages"] for g in index), 3)
            for group in index:
                folder = destination / group["folder"]
                manifest = json.loads((folder / "manifest.json").read_text())
                entry = manifest["pages"][0]
                self.assertEqual(entry["width"], group["width"])
                self.assertEqual(len(entry["sha256"]), 64)
                self.assertTrue((folder / entry["sections"][0]["file"]).is_file())
                self.assertFalse((folder / entry["screenshot"]).exists())
            self.assertEqual(json.loads((destination / "index.json").read_text()), index)

    def test_empty_bounds(self):
        with tempfile.TemporaryDirectory() as tmp:
            root=Path(tmp)
            Image.new("RGB",(100,100)).save(root / "test.png")
            with self.assertRaises(ValueError):
                slice_page(root, {"screenshot":"test.png","url":"/test","articleBounds":{"x":200,"y":0,"width":100,"height":100}})

if __name__ == "__main__":
    unittest.main()
