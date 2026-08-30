
const express = require("express");
const mysql = require("mysql2/promise")

let db = mysql.createPool({
    host:"localhost",
    port:"3306",
    password:"root",
    user:"root",
    connectionLimit:4,
    waitForConnections:true,
    queryFormat:0,
    database: "store"
})

async function connectDB(app,port){
    try {
        const [result] = await db.execute("select 1+1 as result ")
        console.log(result);
        console.log("data base connected successfully");
        app.listen(port,()=>{
            console.log("server is running on port 3000");
        })
    } catch (error) {
        console.log(error);
    }
}

module.exports = {
    db , connectDB
}