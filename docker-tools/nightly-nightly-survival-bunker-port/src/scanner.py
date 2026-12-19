import argparse
import json
import socket
import sys

def scan_ports(host, ports):
    results = {}
    for port in ports:
        sock = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
        sock.settimeout(0.5)
        try:
            result = sock.connect_ex((host, port))
            results[port] = "SECURE_OPEN" if result == 0 else "SEALED_CLOSED"
        except Exception:
            results[port] = "ANOMALY_ERROR"
        finally:
            sock.close()
    return results

def main():
    parser = argparse.ArgumentParser(description="Bunker Port Scanner")
    parser.add_argument("--host", default="127.0.0.1", help="Target host to scan")
    parser.add_argument("--ports", default="22,80,443", help="Comma-separated ports")
    args = parser.parse_args()
    
    ports = [int(p.strip()) for p in args.ports.split(",")]
    scan_data = scan_ports(args.host, ports)
    print(json.dumps({"host": args.host, "scan_results": scan_data}, indent=2))

if __name__ == "__main اصلی__" or __name__ == "__main__":
    main()
