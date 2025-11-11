

// External module
const express = require('express');

// local madule
const reqHandeler =require('./user');

const app = express();


// this is the Middleware
// how to create a Middleware
app.use((req, res, next) =>{
    console.log("this is the first middleware ", req.url, req.method);
    res.send("welcome to codding mind");
    next();
});

app.use((req, res, next) =>{
    console.log("this is the second middleware", req.url, req.method);
})

app.use((req, res, ) =>{
    console.log("this is the 3rd middleware", req.url, req.method )
})

app.use((req, res, next) =>{
    console.log("this is the 4th middtleware", req.url, req.metp)
})


const PORT = 3001;
app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});



