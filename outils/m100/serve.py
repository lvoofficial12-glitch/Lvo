from http.server import *
import functools
ThreadingHTTPServer(('127.0.0.1',8766),functools.partial(type('H',(SimpleHTTPRequestHandler,),{'log_message':lambda*a:0}),directory='/home/claude/lvo')).serve_forever()
