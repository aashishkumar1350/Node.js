const http = require("http");

const server = http.createServer((req, res) => {
  console.log(req.url, req.headers, req.method);
  res.setHeader("Content-type", "text/html");
  if(req.url === '/'){
  res.write(`<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
</head>  
<body>
    <h1>Welcome to Home Page</h1>
</body>
</html>`);
res.end();
  }
  else if(req.url === '/men'){
  res.write(`<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
</head>
<body>
    <h1>Welcome to Men Page</h1>
</body>
</html>`);
res.end();
  }
  else if(req.url === '/women'){
  res.write(`<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
</head>
<body>
    <h1>Welcome to women Page</h1>
</body>
</html>`);
return res.end();
  }
});

const PORT = 3000;

server.listen(PORT, () => {
  console.log(`This is the server http://localhost:${PORT}`);
});
