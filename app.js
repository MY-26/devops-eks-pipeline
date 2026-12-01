const http = require('http');
http.createServer((req, res) => {
  res.end('Hello from my DevOps pipeline - v1\n');
}).listen(3000);
