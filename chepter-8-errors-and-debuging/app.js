const http = require ('http');
const syntaxError = require('./syntax')


const server = http.createServer((req, res) => {
    console.log(req.url, req.method);
    syntaxError();
}
);

const PORT = 3001;

server.listen(PORT, () =>{
    console.log(`this is the server http://localhost:${PORT}`);
});
