import unittest
import os
from src.audit import calculate_entropy, audit_environment

class TestVaultAudit(unittest.TestCase):
    def test_calculate_entropy_zero(self):
        # Mock rationale: empty strings should have zero entropy
        self.assertEqual(calculate_entropy(""), 0.0)

    def test_calculate_entropy_high(self):
        # Mock rationale: highly random keys should yield high entropy
        entropy = calculate_entropy("Tr0ng_P@ssw0rd!_99#Xz")
        self.assertGreater(entropy, 3.0)

    def test_audit_environment_mocked(self):
        # Mock rationale: set controlled env vars for testing offline behavior
        os.environ["WASTELAND_SECRET_KEY"] = "Weak1"
        audit_res = audit_environment()
        self.assertIn("WASTELAND_SECRET_KEY", audit_res)
        self.assertEqual(audit_res["WASTELAND_SECRET_KEY"]["status"], "WEAK")
        del os.environ["WASTELAND_SECRET_KEY"]

if __name__ == "__main__":
    unittest.main()
