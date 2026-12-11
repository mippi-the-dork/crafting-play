import tempfile
import unittest
from pathlib import Path
from PIL import Image
from slice_presentation import slice_page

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
    def test_empty_bounds(self):
        with tempfile.TemporaryDirectory() as tmp:
            root=Path(tmp)
            Image.new("RGB",(100,100)).save(root / "test.png")
            with self.assertRaises(ValueError):
                slice_page(root, {"screenshot":"test.png","url":"/test","articleBounds":{"x":200,"y":0,"width":100,"height":100}})

if __name__ == "__main__":
    unittest.main()
