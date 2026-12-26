import unittest
import os
import tempfile
from src.badge_generator import generate_badge, get_color

class TestBadgeGenerator(unittest.TestCase):
    def test_get_color(self):
        # Mock rationale: verify threat level color mapping
        self.assertEqual(get_color("Catastrophic"), "#b30000")
        self.assertEqual(get_color("High"), "#e65c00")
        self.assertEqual(get_color("Moderate"), "#cca300")
        self.assertEqual(get_color("Low"), "#2d862d")

    def test_generate_badge(self):
        # Mock rationale: verify file creation and content rendering
        with tempfile.TemporaryDirectory() as tmpdir:
            out_path = os.path.join(tmpdir, "badge.svg")
            generate_badge("High", "Radiation Spike", out_path)
            self.assertTrue(os.path.exists(out_path))
            with open(out_path, "r", encoding="utf-8") as f:
                content = f.read()
            self.assertIn("Radiation Spike", content)
            self.assertIn("High", content)

if __name__ == "__main__":
    unittest.main()
