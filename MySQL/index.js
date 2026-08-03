import mysql from "mysql2";

const db = await mysql.createConnection({
    host:"localhost",
    user:"root",
    password:"debug@123",
    // database:""
})

console.log(db);


// 1:to connect to mysql server

