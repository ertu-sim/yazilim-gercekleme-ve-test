import json, os, functools, urllib.request
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler

def llm_sec(veri):
    anahtar = os.environ.get("ANTHROPIC_API_KEY")
    if not anahtar:
        return None
    istem = f"Soru: {veri['soru'][:300]}\nAdaylar: {json.dumps(veri['adaylar'], ensure_ascii=False)}\nSadece en uygun adayın id değerini yaz."
    govde = {"model": "claude-haiku-5-5", "max_tokens": 50, "messages": [{"role": "user", "content": istem}]}
    istek = urllib.request.Request("https://api.anthropic.com/v1/messages", json.dumps(govde).encode(),
        {"x-api-key": anahtar, "anthropic-version": "2023-06-01", "content-type": "application/json"})
    with urllib.request.urlopen(istek, timeout=7) as y:
        metin = "".join(b.get("text", "") for b in json.load(y)["content"])
    return next((a["id"] for a in veri["adaylar"] if a["id"] in metin), None)

class Isleyici(SimpleHTTPRequestHandler):
    def do_POST(self):
        try:
            secim = llm_sec(json.loads(self.rfile.read(int(self.headers["Content-Length"]))))
        except Exception:
            secim = None
        self.send_response(200)
        self.send_header("Content-Type", "application/json")
        self.end_headers()
        self.wfile.write(json.dumps({"id": secim}).encode())

web = os.path.join(os.path.dirname(os.path.abspath(__file__)), "web")
print("Site hazır: http://localhost:8000")
ThreadingHTTPServer(("127.0.0.1", 8000), functools.partial(Isleyici, directory=web)).serve_forever()
