import { MongoClient } from "mongodb";

const client = new MongoClient("mongodb://127.0.0.1:27017");


function connectDB(){
    client.connect().then(()=>{
        console.log("connected successfully")
    }).catch(()=>{
        console.log("Fail to connect")
    })
}

const db = client.db("assignment8");

export{connectDB,client,db}

