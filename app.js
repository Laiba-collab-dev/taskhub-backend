
const http = require('http');

const server = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/html' });

    res.end(`
        <h1>Hello World!</h1>
        <h2>Welcome to Node.js</h2>
        <p>My first Node.js application is running.</p>
    `);
});

server.listen(3000, () => {
    console.log('Server running at http://localhost:3000');
});

