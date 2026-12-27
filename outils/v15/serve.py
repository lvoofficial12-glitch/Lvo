import http.server,socketserver,functools
class S(socketserver.ThreadingMixIn,http.server.HTTPServer):daemon_threads=True
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
S(('127.0.0.1',8790),functools.partial(H,directory='/home/claude/lvo')).serve_forever()
