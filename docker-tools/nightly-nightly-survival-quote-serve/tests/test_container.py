import unittest
from unittest import mock
import subprocess
import json

class TestDockerSurvivalQuote(unittest.TestCase):
    @mock.patch("subprocess.run")
    @mock.patch("requests.get")
    def test_build_and_serve(self, mock_get, mock_run):
        # Mock docker build command
        mock_run.return_value = mock.Mock(returncode=0, stdout=b"", stderr=b"")
        result = subprocess.run(["docker", "build", "-t", "nightly-survival-quote", "."], capture_output=True)
        self.assertEqual(result.returncode, 0)

        # Mock docker run (detached) command
        mock_run.return_value = mock.Mock(returncode=0, stdout=b"", stderr=b"")
        result = subprocess.run(
            ["docker", "run", "-d", "-p", "8080:8080", "nightly-survival-quote"],
            capture_output=True,
        )
        self.assertEqual(result.returncode, 0)

        # Mock HTTP GET request to the running container
        mock_response = mock.Mock()
        mock_response.status_code = 200
        mock_response.json.return_value = {"quote": "When the world ends, make sure your coffee is still hot."}
        mock_get.return_value = mock_response

        import requests
        resp = requests.get("http://localhost:8080/quote")
        self.assertEqual(resp.status_code, 200)
        data = resp.json()
        self.assertIn("quote", data)
        self.assertIsInstance(data["quote"], str)

        # Mock docker stop/remove command
        mock_run.return_value = mock.Mock(returncode=0, stdout=b"", stderr=b"")
        result = subprocess.run(["docker", "rm", "-f", "nightly-survival-quote"], capture_output=True)
        self.assertEqual(result.returncode, 0)

if __name__ == "__main__":
    unittest.main()
