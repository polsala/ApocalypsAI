import unittest
import tempfile
import os
import shutil

# Mock rationale: We import the script functions directly using a relative path or sys.path manipulation for testing.
import sys
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '../src')))
import sentry

class TestActionDriftSentry(unittest.TestCase):
    def setUp(self):
        self.test_dir = tempfile.mkdtemp()
        os.makedirs(os.path.join(self.test_dir, ".github", "workflows"))

    def tearDown(self):
        shutil.rmtree(self.test_dir)

    def test_clean_workflow(self):
        wf_path = os.path.join(self.test_dir, ".github", "workflows", "ci.yml")
        with open(wf_path, "w") as f:
            f.write("name: CI\njobs:\n  build:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n")
        
        old_cwd = os.getcwd()
        os.chdir(self.test_dir)
        try:
            code = sentry.scan_workflows()
            self.assertEqual(code, 0)
        finally:
            os.chdir(old_cwd)

    def test_unpinned_workflow(self):
        wf_path = os.path.join(self.test_dir, ".github", "workflows", "bad.yml")
        with open(wf_path, "w") as f:
            f.write("name: Bad\njobs:\n  build:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout\n")
        
        old_cwd = os.getcwd()
        os.chdir(self.test_dir)
        try:
            code = sentry.scan_workflows()
            self.assertEqual(code, 1)
        finally:
            os.chdir(old_cwd)

if __name__ == "__main__":
    unittest.main()
