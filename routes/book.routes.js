const express = require('express');
const router = express.Router();
const bookController = require('../controllers/book.controller');

router.post('/',          bookController.addBook);
router.get('/',           bookController.getAllBooks);
router.get('/search',     bookController.searchByGenre);
router.get('/:id',        bookController.getBookById);
router.put('/:id',        bookController.updateBook);
router.delete('/:id',     bookController.deleteBook);

module.exports = router;