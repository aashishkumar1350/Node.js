const http = require("http");
const fs = require('fs');

const server = http.createServer((req, res) => {
  if(req.url === "/redirect"){
      console.log(req.url, req.headers, req.method);
  res.setHeader("Content-type", "text/html");
  res.write(`<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=, initial-scale=1.0">
    <title>Document</title>
</head>
<body>
    <form action="/submit" method="post">
    <h1>Login Form</h1>
    <input type="text" placeholder="Enter your name " name="Username" /> <br>
    <label for="male">Male</label>
    <input type="radio" name="gender" id="male" value="male">
    <label for="female">Female</label>
    <input type="radio" name="gender" id="female" value="female"> <br>
    <input type="submit" value="Submit">
    </form>
</body>
</html>`);
return res.end();
  } else if(req.url.toLocaleLowerCase() === "submit-details" && req.method =="POST"){
    fs.writeFileSync("user.txt" , "aashish kUmar");
    res.statusCode == 302;
    res.setHeader('Location', '/')
}
});

const PORT = 3000;

server.listen(PORT, () => {
  console.log(`This is the server http://localhost:${PORT}`);
});
