import unittest
from http.server import HTTPServer
from threading import Thread
import requests
import time
import sys
import os

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '../src')))
from beacon_server import BeaconHandler, BEACONS

class TestBeaconServer(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        # Mock rationale: Start a local test server on an ephemeral port for offline integration checks
        cls.server = HTTPServer(('127.0.0.1', 0), BeaconHandler)
        cls.port = cls.server.server_port
        cls.thread = Thread(target=cls.server.serve_forever)
        cls.thread.daemon = True
        cls.thread.start()
        time.sleep(0.1)

    @classmethod
    def tearDownClass(cls):
        cls.server.shutdown()
        cls.server.server_close()
        cls.thread.join()

    def test_health_endpoint(self):
        response = requests.get(f"http://127.0.0.1:{self.port}/health")
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json(), {"status": "healthy"})

    def test_beacons_endpoint(self):
        response = requests.get(f"http://127.0.0.1:{self.port}/beacons")
        self.assertEqual(response.status_code, 200)
        data = response.json()
        self.assertIn("beacon-alpha", data)
        self.assertEqual(data["beacon-alpha"]["status"], "active")

if __name__ == "__main__":
    unittest.main()
