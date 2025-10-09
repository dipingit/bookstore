const booksTable = require('../models/book.model');
const db = require('../db/index.js');
const {eq} = require('drizzle-orm')
exports.getAllBooks = async (req, res) => {
    const books = await db.select().from(booksTable)
    return res.json(books);
};

exports.getBookById = async (req, res) => {
    const id = parseInt(req.params.id);
    const book = await db.select().from(booksTable).where(eq(table.id, id)).limit(1);
    if(!book){
        return res.status(404).json({error: `Book with id ${id} does not exist`});
    }
    return res.json(book);
}

exports.createBook = async (req, res) => {
    const {title, authorId} = req.body;
    if(!title || title == ''){
        return res.status(400).json({error: `Title is required`});
    }
    
    const [result] = await db.insert(booksTable).values({
        title,
        authorId,
        description
    }).returning({
        id: booksTable.id,
    });
    
    return res.status(201).json({message: 'Book created successfully', id: result.id}); 
};

exports.deleteBook = async (req, res) => {
    const id = parseInt(req.params.id);
    await db.delete(booksTable).where(eq(booksTable.id, id));

    return res.status(200).json({ message: 'Books Deleted'});
}