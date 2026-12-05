import unittest
import sys
import os

# Mock rationale: Test the fortune selection and basic request logic offline without network sockets
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '../src')))

class TestFortuneLogic(unittest.TestCase):
    def test_fortunes_exist(self):
        from server import FORTUNES
        self.assertGreater(len(FORTUNES), 0)
        for f in FORTUNES:
            self.assertIsInstance(f, str)
            self.assertGreater(len(f), 0)

    def test_fortune_selection(self):
        import server
        # Ensure deterministic choice when random seed is set
        import random
        random.seed(42)
        f1 = random.choice(server.FORTUNES)
        random.seed(42)
        f2 = random.choice(server.FORTUNES)
        self.assertEqual(f1, f2)

if __name__ == "__main__":
    unittest.main()
