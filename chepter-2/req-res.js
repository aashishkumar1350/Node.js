const http = require('http');

const server = http.createServer((req, res) =>{
    console.log(req.url, req.method, req.headers);
    res.setHeader('Content-Type', 'text-html');
    res.write(`<html>
        <h2>This is the first response in the node.js</h2>
    </html>`)
    res.end();
});

const PORT = 3002;

server.listen(PORT, () =>{
    console.log(`this is the server http://localhost:${PORT}`);
})