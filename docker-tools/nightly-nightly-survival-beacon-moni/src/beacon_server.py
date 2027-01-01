import http.server
import json
import urllib.parse

BEACONS = {
    "beacon-alpha": {"status": "active", "signal_strength": 98, "location": "Sector 7G"},
    "beacon-beta": {"status": "degraded", "signal_strength": 42, "location": "The Wasteland Ridge"},
    "beacon-omega": {"status": "offline", "signal_strength": 0, "location": "Unknown Void"}
}

class BeaconHandler(http.server.BaseHTTPRequestHandler):
    def do_GET(self):
        parsed_path = urllib.parse.urlparse(self.path)
        if parsed_path.path == "/health":
            self.send_response(200)
            self.send_header("Content-Type", "application/json")
            self.end_headers()
            self.wfile.write(json.dumps({"status": "healthy"}).encode("utf-8"))
        elif parsed_path.path == "/beacons":
            self.send_response(200)
            self.send_header("Content-Type", "application/json")
            self.end_headers()
            self.wfile.write(json.dumps(BEACONS).encode("utf-8"))
        else:
            self.send_response(404)
            self.end_headers()
            self.wfile.write(b"Not Found")

def run(server_class=http.server.HTTPServer, handler_class=BeaconHandler, port=8080):
    server_address = ('', port)
    httpd = server_class(server_address, handler_class)
    print(f"Survival Beacon Monitor running on port {port}...")
    httpd.serve_forever()

if __name__ == "__main__":
    run()
