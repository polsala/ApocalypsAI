import http.server
import socketserver
import random
import json

FORTUNES = [
    "Your git commit will pass CI on the very first try today.",
    "Beware of merge conflicts in the wasteland of legacy branches.
    "A mysterious container will appear in your registry bearing gifts.",
    "Refactor your heart before refactoring the codebase.",
    "404: Hope not found. Please reboot reality."
]

class FortuneHandler(http.server.BaseHTTPRequestHandler):
    def do_GET(self):
        if self.path == "/healthz":
            self.send_response(200)
            self.send_header("Content-Type", "application/json")
            self.end_headers()
            self.wfile.write(json.dumps({"status": "healthy"}).encode("utf-8"))
            return
            
        fortune = random.choice(FORTUNES)
        response = {"fortune": fortune}
        self.send_response(200)
        self.send_header("Content-Type", "application/json")
        self.end_headers()
        self.wfile.write(json.dumps(response).encode("utf-8"))

def run(server_class=socketserver.TCPServer, handler_class=FortuneHandler, port=8080):
    server_address = ("", port)
    httpd = server_class(server_address, handler_class)
    print(f"Serving fortunes on port {port}...")
    httpd.serve_forever()

if __name__ == "__main__":
    run()
