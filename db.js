const mysql = require('mysql2');
require('dotenv').config();

const connection = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
})

connection.connect(err=>{
    if(err)
        throw err;
    console.log('My database Connected')
    connection.query('SELECT 1', (err, results) => {
    if (err) console.error('Test Query Error:', err);
    else console.log('Test Query Success:', results);
  });
})

module.exports = connection;