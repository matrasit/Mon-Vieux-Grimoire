const Book = require('../models/book');
const fs = require('fs');

exports.createBook = (req, res, next) => {
  const bookObject = JSON.parse(req.body.book);
  const initialRating = bookObject.ratings?.[0]?.grade;

    if (typeof initialRating !== 'number'
        || !Number.isFinite(initialRating)
        || initialRating < 0
        || initialRating > 5) {
        return res.status(400).json({
            message: 'La note doit être comprise entre 0 et 5 !'
        });
    }

  delete bookObject._id;
  delete bookObject.userId;
  const book = new Book({
    ...bookObject,
    userId: req.auth.userId,
    imageUrl: `${req.protocol}://${req.get('host')}/images/${req.file.filename}`,
    ratings: [
        { userId: req.auth.userId, 
            grade: initialRating }
    ],
    averageRating: initialRating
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
};
exports.getAllBooks = (req, res, next) => {
  Book.find()
    .then(books => {
      res.status(200).json(books);
    })
    .catch(error => {
      res.status(400).json({
        error: error
      });
    });
};
exports.getBookById = (req, res, next) => {
  Book.findOne({ _id: req.params.id })
    .then(book => res.status(200).json(book))
    .catch(error => res.status(404).json({ error }));
};
exports.updateBook = (req, res, next) => {
    const bookObject = req.file ? {
        ...JSON.parse(req.body.book),
        imageUrl: `${req.protocol}://${req.get('host')}/images/${req.file.filename}`
    } : { ...req.body };
    delete bookObject.userId;
    delete bookObject.ratings;
    delete bookObject.averageRating;
    if (!req.file) {
        delete bookObject.imageUrl;
    }
    Book.findOne({ _id: req.params.id })
        .then(book => {
            if (!book) {
                return res.status(404).json({
                    message: 'Livre introuvable !'
                });
            }
            if (book.userId !== req.auth.userId) {
                res.status(403).json({
                    message: 'Non-autorisé'
                });
            } else {
                Book.updateOne(
                    { _id: req.params.id },
                    { ...bookObject, _id: req.params.id })
                    .then(() => {
                        if (req.file) {
                            const filename = book.imageUrl.split('/images/')[1];
                            fs.unlink(`images/${filename}`, (error) => {
                                if (error) {
                                    console.error(error);
                                }
                                res.status(200).json({
                                    message: 'Livre modifié !'
                                });
                            });
                        } else {
                            res.status(200).json({
                                message: 'Livre modifié !'
                            });
                        }
                    })
                    .catch(error => res.status(400).json({ error }));
            }
        })
        .catch(error => {
            res.status(500).json({ error });
        });
};
exports.deleteBook = (req, res, next) => {
  Book.findOne({ _id: req.params.id })
    .then((book) => {
      if (book.userId !== req.auth.userId) {
        res.status(403).json({ message: 'Non-autorisé' });
      } else {
        const filename = book.imageUrl.split('/images/')[1];
        fs.unlink(`images/${filename}`, () => {
          Book.deleteOne({ _id: req.params.id })
            .then(() => res.status(200).json({ message: 'Livre supprimé !'}))
            .catch(error => res.status(400).json({ error }));
        });
      }
    })
    .catch((error) => {
      res.status(400).json({ error });
    });
};
exports.addRating = (req, res, next) => {
    const userId = req.auth.userId;
    const rating = req.body.rating;

    if (typeof rating !== 'number' || !Number.isFinite(rating)
        || rating < 0 || rating > 5) {
        return res.status(400).json({
            message: 'La note doit être comprise entre 0 et 5 !'
        });
    }

    Book.findOne({ _id: req.params.id })
        .then(book => {
            if (!book) {
                return res.status(404).json({
                    message: 'Livre introuvable !'
                });
            }
            const alreadyRated = book.ratings.some(
                rating => rating.userId === userId
            );
            if (alreadyRated) {
                return res.status(400).json({
                    message: 'Vous avez déjà noté ce livre !'
                });
            }
            book.ratings.push({
                userId: userId,
                grade: rating
            });
            const totalRating = book.ratings.reduce(
                (total, rating) => total + rating.grade, 0
            );
            book.averageRating = totalRating / book.ratings.length;

            return book.save()
                .then(updatedBook => res.status(200).json(updatedBook))
                .catch(error => res.status(400).json({ error }));
        })
        .catch(error => res.status(500).json({ error }));
};
exports.getBestRatedBooks = (req, res, next) => {
    Book.find()
        .sort({ averageRating: -1 })
        .limit(3)
        .then(books => res.status(200).json(books))
        .catch(error => res.status(500).json({ error }));
};