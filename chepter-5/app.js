const http = require('http');
const reqHandeler =require('./user');

const server = http.createServer(reqHandeler);

const PORT = 3001;

server.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});