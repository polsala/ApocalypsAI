import http.server
import socketserver
import random
import json

PORT = 8080

FORTUNES = [
    "Your backup tape from 2029 will finally restore successfully, but only contains cat memes.",
    "Beware of radioactive rubber ducks in the coolant reservoir.",
    "A mysterious stranger will offer you a valid SSH key when you least expect it.",
    "The void stares back, and it asks if you remembered to close your database connections.",
    "Your legacy code will outlive us all, whispering secrets to the cosmic background radiation."
]

class FortuneHandler(http.server.SimpleHTTPRequestHandler):
    def do_GET(self):
        self.send_response(200)
        self.send_header("Content-type", "application/json")
        self.end_headers()
        fortune = random.choice(FORTUNES)
        response = {"status": "surviving", "fortune": fortune}
        self.wfile.write(json.dumps(response).encode("utf-8"))

def run(server_class=socketserver.TCPServer, handler_class=FortuneHandler):
    server_address = ('', PORT)
    httpd = server_class(server_address, handler_class)
    print(f"Serving post-apocalyptic wisdom on port {PORT}...")
    httpd.serve_forever()

if __name__ == '__main__':
    run()
