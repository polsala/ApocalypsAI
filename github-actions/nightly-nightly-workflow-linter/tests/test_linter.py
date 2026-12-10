import unittest
import os
import tempfile
import shutil
import sys

# Mock rationale: We import the linter module dynamically from the parent src directory for offline test execution.
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '../src')))
import linter

class TestWorkflowLinter(unittest.TestCase):
    def setUp(self):
        self.test_dir = tempfile.mkdtemp()
        self.workflows_dir = os.path.join(self.test_dir, '.github', 'workflows')
        os.makedirs(self.workflows_dir)

    def tearDown(self):
        shutil.rmtree(self.test_dir)

    def test_valid_workflow(self):
        wf_path = os.path.join(self.workflows_dir, 'valid.yml')
        with open(wf_path, 'w') as f:
            f.write("name: Test\njobs:\n  build:\n    steps:\n      - uses: actions/checkout@v4\n")
        code = linter.lint_workflows(workflows_dir=self.workflows_dir)
        self.assertEqual(code, 0)

    def test_unpinned_action(self):
        wf_path = os.path.join(self.workflows_dir, 'unpinned.yml')
        with open(wf_path, 'w') as f:
            f.write("name: Test\njobs:\n  build:\n    steps:\n      - uses: actions/checkout\n")
        code = linter.lint_workflows(workflows_dir=self.workflows_dir)
        self.assertEqual(code, 1)

if __name__ == '__main__':
    unittest.main()
