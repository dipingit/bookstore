const authorTable = require('../models/author.model.js');
const db = require('../db/index');
const {eq} = require('drizzle-orm');

exports.createAuthor = async(req, res) => {
    const {firstName, lastName, email} = req.body;
    if(!firstName || firstName == ''){
        return res.status(400).json({error: `firstName is required`});
    }
    if(!lastName || lastName == ''){
        return res.status(400).json({error: `lastName is required`});
    }
    if(!email || email == ''){
        return res.status(400).json({error: `email is required`});
    }
    const [result] = await db.insert(authorTable).values({
        firstName,
        lastName,
        email
    }).returning({firstName: authorTable.firstName});

    return res.status(201).json({message: 'Author created successfully', firstName: result.firstName}); 

}