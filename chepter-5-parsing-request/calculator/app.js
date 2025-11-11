const http = require('http');
const {requestHandler} = require('./calculator')

const server = http.createServer(requestHandler);

const PORT = 3001;

server.listen(PORT,()=>{
    console.log(`this is the server http://localhost:${PORT}`)
})