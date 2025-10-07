const {books} = require('../models/book');

exports.getAllBooks = (req, res) => {
    res.json(books);
};

exports.getBookById = (req, res) => {
    const id = parseInt(req.params.id);
    if(isNaN(id)){
        return res.status(400).json({error: `id must be of type number`});
    }
    const book = books.find((e) => e.id === id); // Select * from books where id = {id}
    if(!book){
        return res.status(404).json({error: `Book with id ${id} does not exist`});
    }
    return res.json(book);
}

exports.createBook = (req, res) => {
    const {title, author} = req.body;
    if(!title || title == ''){
        return res.status(400).json({error: `Title is required`});
    }
    if(!author || author == ''){
        return res.status(400).json({error: `Author is required`});
    }
    const id = books.length + 1;
    const book = {id, title, author};
    books.push(book);
    return res.status(201).json('Book created successfully', id); 
};

exports.deleteBook = (req, res) => {
    const id = parseInt(req.params.id);
    if(isNaN(id)){
        return res.status(201).json({error: `id must be of type number`});
    }
    const indexToDelete = books.findIndex((e) => e.id === id);
    if(indexToDelete < 0){
        return res.status(400).json({error: `Book with ${id} does not exist`});
    }

    books.splice(indexToDelete, 1);
    return res.status(200).json({ message: 'Books Deleted'});
}