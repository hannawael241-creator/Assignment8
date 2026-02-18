import { Router } from "express";
import { createAuthor, createBooksCollection , createBooksIndex, createDocument, createLogsCollection, 
    findBookByTitle, 
    findBooksByYears, 
    findBooksGenre, 
    getBooksBylimit, 
    insertLogs, insertManyBooks, updateBookYear, findBooksWithInteger, 
    getBooksExclude,
    deleteBooksBefore,
    aggregateBooksAfter,
    aggregateBooksField,
    sepreateGenres,
    joinBooksLogs} 
from "./collection.service.js";


const router = Router()

router.post("/books", async(req, res)=>{
    const result = await createBooksCollection();
    return res.json(result);
});

router.post("/authors", async (req, res) => {
    const result = await createAuthor(req.body);
    return res.json(result);
});

router.post("/logs/capped", async (req, res) => {
    const result = await createLogsCollection();
    return res.json(result);
});

router.post("/index", async (req , res)=>{
    const result = await createBooksIndex();
    return res.json(result);
});

router.post("/collection/books", async(req , res)=>{
    const result = await createDocument(req.body);
    return res.json(result);
});

router.post("/books/batch", async (req,res)=>{
    const result = await insertManyBooks(req.body);
    return res.json(result);
});

router.post("/logs",async (req,res) => {
    const result = await insertLogs(req.body);
    return res.json(result);
});

router.patch("/books/:title", async (req,res)=>{
    const result = await updateBookYear(req.params.title);
    return res.json(result);
});

router.get("/books/title", async (req , res)=> {
    const result = await findBookByTitle(req.query.title);
    return res.json(result);
});

router.get("/books/year", async (req, res) => {
    const { from, to } = req.query;
    const result = await findBooksByYears(from, to);
    return res.json(result);
});

router.get("/books/genre", async (req,res) =>{
    const result = await findBooksGenre();
    return res.json(result);
});

router.get("/books/limit",async(req,res)=>{
    const result = await getBooksBylimit();
    return res.json(result);
});

router.get("/books/yearInt", async(req , res)=>{
    const result = await findBooksWithInteger();
    return res.json(result)
});

router.get("/books/genresExcluded",async (req , res) =>{
    const result = await getBooksExclude();
    return res.json(result); 
});

router.delete("/books/before-year", async (req, res) => {
    const result = await deleteBooksBefore(req.query.year);
    return res.json(result);
});

router.get("/books/aggregate1",async (req , res) =>{
    const result = await aggregateBooksAfter();
    return res.json(result);
});

router.get("/books/aggregate2", async (req,res) =>{
    const result = await aggregateBooksField();
    return res.json(result);
});

router.get("/books/aggregate3",async (req,res) =>{
    const result = await sepreateGenres();
    return res.json(result);
});

router.get("/books/aggregate4", async (req, res) => {
    const result = await joinBooksLogs();
    return res.json(result);
});

export default router;
