const {sumRequestHandler} = require('./sum')


const requestHandler = (req, res) =>{
    console.log(req.url, req.method);

    if(req.url === '/'){
        res.setHeader('content-type', 'text/html');
        res.write(`<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=, initial-scale=1.0">
    <title>Document</title>
</head>
<body>
    <h1>welcome to home page</h1>
    <a href="calculator">Go to calculator </a>

</body>
</html>`)
return res.end();
    }else if(req.url.toLowerCase() === '/calculator'){
        res.setHeader('content-type', 'text/html');
        res.write(`<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=, initial-scale=1.0">
    <title>Document</title>
</head>
<body>
    <h1>this is the calculator page</h1>
    <form action="/calculator-result" method="POST">
    <input type="text" placeholder="enter the number" name="first"/>
    <input type="text" placeholder="enter the number" name="second"/>
    <input type="submit" value="sum"/>
     </form>


</body>
</html>`);
return res.end();
}else if(req.url.toLowerCase() === '/sum-result' && req.method === "POST"){
    sumRequestHandler(req, res);
    return res.end();
}
    res.setHeader('content-type', 'text/html');
    res.write(`<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=, initial-scale=1.0">
    <title>Document</title>
</head>
<body>
<h1> 404 error page </h1>
        
</body>
</html>`);
return res.end();


}

exports.requestHandler = requestHandler;

