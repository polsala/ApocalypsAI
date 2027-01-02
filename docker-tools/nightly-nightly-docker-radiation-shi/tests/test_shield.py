import unittest
import sys
import os

# Add src to path for imports
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '../src')))

from shield_service import ShieldHandler

class TestRadiationShield(unittest.TestCase):
    def test_calculate_shield_integrity_optimal(self):
        # Mock rationale: Test with low seismic activity and high power reserves
        handler = ShieldHandler.__new__(ShieldHandler)
        result = handler.calculate_shield_integrity(seismic_activity=1.0, power_reserves=90.0)
        self.assertEqual(result["shield_status"], "OPTIMAL")
        self.assertGreaterEqual(result["integrity_score"], 50.0)

    def test_calculate_shield_integrity_critical(self):
        # Mock rationale: Test with extreme seismic activity and low power reserves
        handler = ShieldHandler.__new__(ShieldHandler)
        result = handler.calculate_shield_integrity(seismic_activity=25.0, power_reserves=10.0)
        self.assertEqual(result["shield_status"], "CRITICAL BREACH")
        self.assertLess(result["integrity_score"], 20.0)

if __name__ == '__main__':
    unittest.main()
