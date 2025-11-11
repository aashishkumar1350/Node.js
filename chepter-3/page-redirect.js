// Creating server 
const http = require('http');

const server = http.createServer((req, res) => {
    console.log(req.url, req.method, req.headers);


    // This is the code for page redirect to the another page 
    // Use of if esle condition in node.js

    if (req.url === '/home'){
        res.write("welcome to home page");
        return res.end();
    }else if(req.url === '/men'){
        res.write("welvome to men page");  
        return res.end();
    }else if(req.url === '/women'){
        res.write("women page")
        return res.end();
    }else if(req.url === '/service'){
        res.write("service page");
        return res.end();
    }
    res.setHeader('Content-type', 'text/html')
    res.write(`<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>page-redirect</title>
</head>
<body>
    <div class="container">
        <ul>
            <li><a href="home">HOME</a></li>    
            <li><a href="men">MEN</a></li>
            <li><a href="women">Women</a></li>
            <li><a href="service">SERVICE</a></li>
        </ul>
    </div>
</body>
</html>`)
res.end();

});

const PORT = 3001;

server.listen(PORT, () => {
    console.log(`this is the server http://localhost:${PORT}`);
})