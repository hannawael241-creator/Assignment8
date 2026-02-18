import { title } from "node:process";
import { db } from "../../DB/connection.js";

export const createBooksCollection = async () => {

    await db.createCollection("books", {
        validator: {
            $jsonSchema: {
                bsonType: "object",
                required: ["title"],
                properties: {
                    title: {
                        bsonType: "string",
                        minLength: 1
                    }
                }
            }
        }
    });

    return { ok: 1 };
};

export const createAuthor = async (data) => {
    return await db.collection("authors").insertOne(data);
};


export const createLogsCollection = async () => {
    await db.createCollection("logs", {
        capped: true,
        size: 1024 * 1024
    });

return { ok: 1 };
};

export const createBooksIndex = async () => {
    return await db.collection("books").createIndex({ title: 1 });
};

export const createDocument = async (data) =>{
    return await db.collection("books").insertOne(data);
};

export const insertManyBooks = async (data) =>{
    return await db.collection("books").insertMany(data);
};

export const insertLogs = async (data) =>{
    return await db.collection("logs").insertOne(data);
};

export const updateBookYear = async (title) => {
    return await db.collection("books").updateOne(
        {title : title},
        {$set: { year : 2022}}
    );
};

export const findBookByTitle = async (title) =>{
    return await db.collection("books").findOne({title})
} ;

export const findBooksByYears = async (from ,to) =>{
    return await db.collection("books").find({ year : 
        { $gte : Number(from) , $lte : Number(to)}}).toArray();
}

export const findBooksGenre = async () =>{
    return await db.collection("books").find({genres : "Science Fiction"}).toArray();
};

export const getBooksBylimit = async ()=>{
    return await db.collection("books").find().sort({year : -1}).skip(2).limit(3).toArray()
};

export const findBooksWithInteger = async()=>{
    return await db.collection("books").find({year:{$type:"int"} }).toArray()
};

export const getBooksExclude = async()=>{
    return await db.collection("books").find({genres :
        { $nin :["horror" , "Science Fiction"]}  }).toArray()
};

export const deleteBooksBefore = async (year) =>{
    return await db.collection("books").deleteMany({year: {$lt :Number(year) } });
};

export const aggregateBooksAfter = async () =>{
    return await db.collection("books").aggregate([
        {$match :{
            year:{ $gte : 2000},
        }},
        {
            $sort: {year :-1}
        }
    ]).toArray()
};

export const aggregateBooksField = async () =>{
    return await db.collection("books").aggregate([
        {$match :{
            year:{ $gte : 2000} 
        }},
        {
            $project :{
                 _id: 0,
                title: 1,
                author: 1,
                year: 1
            }
        }
    ]).toArray()
};

export const sepreateGenres = async ()=>{
    return await db.collection("books").aggregate([
        {
            $unwind: "$genres"
        },
        {
            $project: {
                _id: 0,
                title: 1,
                genres: 1
            }
        }
    ]).toArray()
};

import { ObjectId } from "mongodb";

export const joinBooksLogs = async () => {
return await db.collection("logs").aggregate([
     {
         $lookup: {
             from: "books",
             localField: "book_id",
             foreignField: "_id",
              as: "book_details"
            }
        },
        {
            $project: {
             _id: 0,
             action: 1,
             book_details: {
                title: 1,
                author: 1,
                 year: 1
                }
            }
        }
    ]).toArray();
};