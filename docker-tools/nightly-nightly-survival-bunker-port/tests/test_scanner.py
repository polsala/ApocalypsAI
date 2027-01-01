import unittest
from unittest.mock import patch, MagicMock
import sys
import os

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '../src')))
from scanner import scan_ports

class TestScanner(unittest.TestCase):
    @patch('socket.socket')
    def test_scan_ports_mock(self, mock_socket_class):
        # Mock rationale: simulate socket connection outcomes deterministically offline
        mock_sock = MagicMock()
        mock_sock.connect_ex.side_effect = [0, 111] # 0 = open, 111 = closed
        mock_socket_class.return_value = mock_sock
        
        results = scan_ports('127.0.0.1', [80, 443])
        self.assertEqual(results[80], "SECURE_OPEN")
        self.assertEqual(results[443], "SEALED_CLOSED")

if __name__ == '__main__':
    unittest.main()
