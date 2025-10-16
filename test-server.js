const http = require('http');

const server = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('Test server running');
});

server.listen(3002, 'localhost', () => {
    console.log('Test server running at http://localhost:3002/');
});