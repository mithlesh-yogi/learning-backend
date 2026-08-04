import mysql from "mysql2";

const connection = await mysql.createConnection({
    host:"localhost",
    user:"root",
    password:"debug@123",
    // database:""
})

connection.connect((error)=>{
    if(error){
        console.log("connection Failed");
        console.log(error);
        return;
    }
    console.log("Connected to MySQL server");
});


// 1:to connect to mysql server

