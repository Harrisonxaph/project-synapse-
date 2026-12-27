"""For WebKit, shut the origin down after precaching instead of emulating offline."""
import threading
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer


class Quiet(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


class Origin:
    def __init__(self, engine):
        self.server = None
        if engine == 'webkit':
            self.server = ThreadingHTTPServer(('127.0.0.1', 0), Quiet)
            threading.Thread(target=self.server.serve_forever, daemon=True).start()
        port = self.server.server_port if self.server else 8050
        self.url = f'http://127.0.0.1:{port}/'

    def disconnect(self, page):
        page.wait_for_function('!!navigator.serviceWorker.controller')
        if self.server:
            self.server.shutdown()
            self.server.server_close()
        else:
            page.context.set_offline(True)
