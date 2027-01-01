import unittest
from unittest.mock import patch, MagicMock
import sys
import os

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '../src')))
from scanner import scan_ports

class TestScanner(unittest.TestCase):
    @patch('socket.socket')
    def test_scan_ports_open_and_closed(self, mock_socket_class):
        # Mock rationale: We mock socket connections to avoid network I/O and ensure deterministic, offline test execution.
        mock_sock_instance = MagicMock()
        # connect_ex returns 0 for success (open), and non-zero for closed
        mock_sock_instance.connect_ex.side_effect = [0, 111]
        mock_socket_class.return_value = mock_sock_instance

        results = scan_ports("127.0.0.1", [80, 443])
        self.assertEqual(results[80], "OPEN")
        self.assertEqual(results[443], "CLOSED")

if __name__ == '__main__':
    unittest.main()
