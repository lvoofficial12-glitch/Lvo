import http.server,socketserver,os
os.chdir('/home/claude/lvo')
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a):pass
class S(socketserver.ThreadingMixIn,http.server.HTTPServer):daemon_threads=True
S(('127.0.0.1',8766),H).serve_forever()
