import http from 'node:http';
const port = process.env.PORT || 3000;
const started = new Date().toISOString();
http.createServer((req,res)=>{
  res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'});
  res.end('<h1>render-hello</h1><p>instance started at '+started+'</p><p>request: '+req.url+'</p>');
}).listen(port);
