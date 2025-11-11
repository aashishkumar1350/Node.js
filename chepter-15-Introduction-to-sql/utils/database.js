const mysql = require("mysql2");

const pool = mysql.createPool({
    host: "localhost",
    user: "root",
    password: "Aashish@7902",
    database : "airbnb"

});

module.exports = pool.promise();