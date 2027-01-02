import json
from http.server import HTTPServer, BaseHTTPRequestHandler

class ShieldHandler(BaseHTTPRequestHandler):
    def do_GET(self):
        if self.path == '/health' or self.path == '/':
            status = self.calculate_shield_integrity(seismic_activity=2.4, power_reserves=88.5)
            response = json.dumps(status).encode('utf-8')
            self.send_response(200)
            self.send_header('Content-Type', 'application/json')
            self.send_header('Content-Length', str(len(response)))
            self.end_headers()
            self.wfile.write(response)
        else:
            self.send_response(404)
            self.end_headers()

    def calculate_shield_integrity(self, seismic_activity: float, power_reserves: float) -> dict:
        # Mock rationale: Deterministic calculation for bunker shield health
        base_integrity = 100.0
        degradation = (seismic_activity * 3.5) - (power_reserves * 0.1)
        integrity = max(0.0, min(100.0, base_integrity - abs(degradation)))
        
        status = "OPTIMAL"
        if integrity < 50.0:
            status = "WARNING"
        if integrity < 20.0:
            status = "CRITICAL BREACH"
            
        return {
            "shield_status": status,
            "integrity_score": round(integrity, 2),
            "seismic_activity": seismic_activity,
            "power_reserves": power_reserves
        }

def run(server_class=HTTPServer, handler_class=ShieldHandler, port=8080):
    server_address = ('', port)
    httpd = server_class(server_address, handler_class)
    print(f'Radiation Shield Service running on port {port}...')
    httpd.serve_forever()

if __name__ == '__main__':
    run()
