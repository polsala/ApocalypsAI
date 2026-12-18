import sys
import socket

def scan_ports(target_host, ports):
    print(f"Scanning {{target_host}} for open bunker ports...")
    results = {}
    for port in ports:
        sock = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
        sock.settimeout(1.0)
        try:
            result = sock.connect_ex((target_host, port))
            if result == 0:
                results[port] = "OPEN"
                print(f"[!] Port {{port}}: OPEN - Danger! Sanctuary exposed!")
            else:
                results[port] = "CLOSED"
                print(f"[-] Port {{port}}: CLOSED - Safe.")
        except Exception as e:
            results[port] = f"ERROR: {{e}}"
        finally:
            sock.close()
    return results

if __name__ == '__main__':
    if len(sys.argv) < 3:
        print("Usage: python scanner.py <host> <port1,port2,...>")
        sys.exit(1)
    
    host = sys.argv[1]
    port_list = [int(p.strip()) for p in sys.argv[2].split(',')]
    scan_ports(host, port_list)
