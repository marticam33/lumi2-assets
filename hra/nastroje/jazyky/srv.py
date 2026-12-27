import http.server,os,re,sys
class H(http.server.SimpleHTTPRequestHandler):
    def do_GET(s):
        p=s.translate_path(s.path);m=re.match(r"bytes=(\d+)-(\d*)",s.headers.get("Range",""))
        if not m or not os.path.isfile(p):return super().do_GET()
        n=os.path.getsize(p);a=int(m[1]);b=min(int(m[2] or n-1),n-1)
        if a>=n:s.send_error(416);return
        s.send_response(206);s.send_header("Content-Type",s.guess_type(p));s.send_header("Accept-Ranges","bytes");s.send_header("Content-Range",f"bytes {a}-{b}/{n}");s.send_header("Content-Length",str(b-a+1));s.end_headers()
        try:
            with open(p,"rb") as f:
                f.seek(a);s.wfile.write(f.read(b-a+1))
        except OSError:pass
os.chdir(sys.argv[1]);http.server.ThreadingHTTPServer(("",8125),H).serve_forever()