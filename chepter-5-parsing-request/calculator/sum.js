const sumRequestHandler = (req, res) => {
    console.log("this is the sum ", req.url)
    const body = [];

    req.on('data', chunk => {
        body.push(chunk);
    });

    req.on('end', () => {
        const bodyStr = Buffer.concat(body).toString();
        console.log(bodyStr);

        const params = new URLSearchParams(bodyStr);
        const bodyObject = Object.fromEntries(params);
        console.log(bodyObject);

        const firstNum = Number(bodyObject.first);
        const secondNum = Number(bodyObject.second);

        const result = firstNum + secondNum;
        console.log("Sum is:", result);

        res.setHeader('Content-Type', 'text/html');
        res.write(`<html><body><h1>Result: ${result}</h1><a href="/calculator">Back</a></body></html>`);
        return res.end();
    });
}
