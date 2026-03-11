const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Book title is required'],
    trim: true
  },
  author: {
    type: String,
    required: [true, 'Author name is required'],
    trim: true
  },
  genre: {
    type: String,
    required: [true, 'Genre is required']
  },
  isbn: {
    type: String,
    unique: true,
    required: [true, 'ISBN is required']
  },
  publishedYear: {
    type: Number
  },
  availableCopies: {
    type: Number,
    default: 1,
    min: 0
  },
  description: {
    type: String
  }
}, { timestamps: true });

module.exports = mongoose.model('Book', bookSchema);