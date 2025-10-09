const express = require('express');
const app = express();
const bookRouter = require('./routes/books.routes');
const authorRouter = require('./routes/author.routes');

const PORT = 8000;

//middlewares
app.use(express.json());

//Routes
app.use('/books', bookRouter);
app.use('/author', authorRouter);

app.listen(PORT, ()=> console.log(`Server is running on, ${PORT}`));