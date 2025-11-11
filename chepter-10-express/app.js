const express = require("express");

const app = express();

const bodyParser = require("body-parser");

app.get("/", (req, res, next) => {
  console.log(req.url, req.method);
  res.send("<h1>welcome to the page </h1>");
});

app.get("/contact-us", (req, res, next) => {
  console.log(req.url, req.method);
  res.send(`<h2> this is the home page </h2>
        <a href="home"> home </a>`);
});

app.use(bodyParser.urlencoded());

app.post("/contact-us", (req, res) => {
  console.log("handling /contact-us", req.url, req.method, req.body);
  res.send("<h1> we'll infrome you soon </h1>");
});

const PORT = 3001;

app.listen(PORT, () => {
  console.log(`this is the server $http://localhost:${PORT}`);
});
