import express from "express";
import { connectDB } from "./DB/connection.js";
import createCollection from "./modules/collection/collection.controller.js";
import { createAuthor, createLogsCollection ,createBooksIndex, createDocument ,
     insertManyBooks, insertLogs, updateBookYear, 
     findBookByTitle,
     findBooksByYears,
     findBooksGenre,
     getBooksBylimit,
     findBooksWithInteger,
     getBooksExclude,
     deleteBooksBefore,
     aggregateBooksAfter,
     aggregateBooksField,
     sepreateGenres,
     joinBooksLogs}
from "./modules/collection/collection.service.js";


const app = express();
const port = 3000;

app.use(express.json());
connectDB();

app.use(createCollection , createAuthor , createLogsCollection , 
    createBooksIndex , createDocument , insertManyBooks , insertLogs , 
    updateBookYear , findBookByTitle , findBooksByYears , findBooksGenre ,
     getBooksBylimit , findBooksWithInteger , getBooksExclude , deleteBooksBefore ,
      aggregateBooksAfter , aggregateBooksField , sepreateGenres , joinBooksLogs);

app.listen(port, () => {
    console.log("Application is runing on port",port);
});
