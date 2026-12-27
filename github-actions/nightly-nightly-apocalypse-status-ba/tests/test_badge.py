# Mock rationale: Testing SVG structure generation offline without writing to filesystem
import unittest
import sys
import os

sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), '../src')))
from generate_badge import create_badge

class TestBadgeGenerator(unittest.TestCase):
    def test_badge_content(self):
        svg = create_badge("Sector-4", "low")
        self.assertIn("Sector-4", svg)
        self.assertIn("#4c1", svg)
        self.assertIn("rads: low", svg)

    def test_critical_radiation(self):
        svg = create_badge("Core", "critical")
        self.assertIn("#e05d44", svg)
        self.assertIn("rads: critical", svg)

if __name__ == '__main__':
    unittest.main()
