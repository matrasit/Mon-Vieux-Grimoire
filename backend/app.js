require('dotenv').config();
const mongoose = require('mongoose');
const express = require('express');
const app = express();

const Book = require('./models/book');

mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('Connexion à MongoDB réussie !'))
  .catch(error => console.error(
    'Connexion à MongoDB échouée :',
    error.message
  ));

app.use(express.json());

app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content, Accept, Content-Type, Authorization');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, PATCH, OPTIONS');
  next();
});

app.post('/api/books', (req, res, next) => {
  const book = new Book({
    ...req.body
  });
  book.save()
    .then(() => {
      res.status(201).json({
        message: 'Livre ajouté avec succès !'
      });
    })
    .catch(error => {
      res.status(400).json({
        error: error
      });
    });
});

app.get('/api/books', (req, res, next) => {
  Book.find()
    .then(books => {
      res.status(200).json(books);
    })
    .catch(error => {
      res.status(400).json({
        error: error
      });
    });
});

module.exports = app;