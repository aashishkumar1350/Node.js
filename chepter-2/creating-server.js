 // how to create a server in the begining of the node.js

const http = require('http');

const server = http.createServer((req, res) =>{
    console.log(res);
})

const PORT = 3002;

server.listen(PORT, () =>{
    console.log(`this is server http://localhost:${PORT}`)
})