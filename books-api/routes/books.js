const express = require('express');
const Book = require('../models/books');

const router = express.Router();

function isAuthenticated(req, res, next) {
  if (req.session.isAuthenticated && req.session.user)
    return next();
  return res.status(403).json({ message: 'Access denied. Please login first.' });
}

router.use(isAuthenticated);

router.get('/', async (req, res) => {
  try {
    const books = await Book.find();
    res.json(books);
  } catch (err) {
    res.status(500).json({ message: 'Error retrieving books', error: err });
  }
});

router.post('/', async (req, res) => {
  const { title, author } = req.body;
  if (!title || !author)
    return res.status(400).json({ message: 'Title and author are required' });

  try {
    const newBook = new Book({ title, author });
    const savedBook = await newBook.save();
    res.status(201).json(savedBook);
  } catch (err) {
    res.status(500).json({ message: 'Error saving book', error: err });
  }
});

module.exports = router;
