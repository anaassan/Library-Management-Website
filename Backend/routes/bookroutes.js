
const express = require("express");
const router = express.Router();
const Book = require("../models/Book");

// GET - Get all books
router.get("/", async (req, res) => {
    try {
        const books = await Book.find();
        res.status(200).json(books);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// GET - Get one book by ID
router.get("/:id", async (req, res) => {
    try {
        const book = await Book.findById(req.params.id);

        if (!book) {
            return res.status(404).json({
                message: "Book not found"
            });
        }

        res.status(200).json(book);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// POST - Add new book
router.post("/", async (req, res) => {
    try {
        const newBook = new Book(req.body);
        const savedBook = await newBook.save();

        res.status(201).json(savedBook);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// BORROW - Borrow a book
router.post("/:id/borrow", async (req, res) => {
    try {
        const book = await Book.findById(req.params.id);

        if (!book) {
            return res.status(404).json({
                message: "Book not found"
            });
        }

        // Initialize old books that do not have these fields
        if (book.quantity == null) {
            book.quantity = 1;
        }

        if (book.availableCopies == null) {
            book.availableCopies = book.quantity;
        }

        if (book.availableCopies <= 0) {
            return res.status(400).json({
                message: "No available copies to borrow"
            });
        }

        book.availableCopies -= 1;

        await book.save();

        res.status(200).json({
            message: "Book borrowed successfully",
            book: book
        });

    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// RETURN - Return a book
router.post("/:id/return", async (req, res) => {
    try {
        const book = await Book.findById(req.params.id);

        if (!book) {
            return res.status(404).json({
                message: "Book not found"
            });
        }

        if (book.quantity == null) {
            book.quantity = 1;
        }

        if (book.availableCopies == null) {
            book.availableCopies = book.quantity;
        }

        if (book.availableCopies >= book.quantity) {
            return res.status(400).json({
                message: "All copies are already available"
            });
        }

        book.availableCopies += 1;

        await book.save();

        res.status(200).json({
            message: "Book returned successfully",
            book: book
        });

    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// PUT - Update book
router.put("/:id", async (req, res) => {
    try {
        const updatedBook = await Book.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!updatedBook) {
            return res.status(404).json({
                message: "Book not found"
            });
        }

        res.json(updatedBook);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// DELETE - Delete book
router.delete("/:id", async (req, res) => {
    try {
        const deletedBook = await Book.findByIdAndDelete(req.params.id);

        if (!deletedBook) {
            return res.status(404).json({
                message: "Book not found"
            });
        }

        res.json({
            message: "Book deleted successfully"
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

module.exports = router;
