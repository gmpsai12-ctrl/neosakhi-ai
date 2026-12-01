const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const files = {'/':'index.html','/app.js':'app.js','/style.css':'style.css','/knowledge.js':'knowledge.js'};
const types = {'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8'};
http.createServer((req,res)=>{
  const file = files[req.url.split('?')[0]];
  if (!file) {res.writeHead(404);return res.end('Not found');}
  res.setHeader('Content-Type',types[path.extname(file)]);
  res.setHeader('X-Content-Type-Options','nosniff');
  fs.createReadStream(path.join(__dirname,'public',file)).pipe(res);
}).listen(Number(process.env.PORT || 3000),'0.0.0.0');
