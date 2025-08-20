const http = require('http');
const url = require('url')

const server = http.createServer((req, res)=>{
  const parsedUrl = url.parse(req.url, true);
  const pathname = parsedUrl.pathname;
  const query = parsedUrl.query;

  res.writeHead(200, {'Content-Type': 'application/json'});

  if (pathname === '/ping') {
    res.end(JSON.stringify({ message: 'pong', query }));
  } else {
    res.end(JSON.stringify({ error: 'Not Found' }));
  }
})

server.listen(3000, () => {
  console.log('Server is running on http://localhost:3000');
})
