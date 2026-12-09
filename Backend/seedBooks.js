
const mongoose = require("mongoose");
const Book = require("./models/Book");
require("dotenv").config();

const books = [
    {
        title: "The Great Gatsby",
        author: "F. Scott Fitzgerald",
        category: "Fiction",
        year: 1925,
        image: "book1.jpg"
    },
    {
        title: "A Brief History of Time",
        author: "Stephen Hawking",
        category: "Science",
        year: 1988,
        image: "book2.jpg"
    },
    {
        title: "Sapiens",
        author: "Yuval Noah Harari",
        category: "History",
        year: 2011,
        image: "book3.jpg"
    },
    {
        title: "Clean Code",
        author: "Robert C. Martin",
        category: "Technology",
        year: 2008,
        image: "book4.jpg"
    },
    {
        title: "The Alchemist",
        author: "Paulo Coelho",
        category: "Fiction",
        year: 1988,
        image: "book5.jpg"
    },
    {
        title: "Cosmos",
        author: "Carl Sagan",
        category: "Science",
        year: 1980,
        image: "book6.jpg"
    }
];

async function seedBooks() {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        await Book.insertMany(books);

        console.log("6 books added successfully!");

        await mongoose.disconnect();
       } catch (error) {
        console.dir(error, { depth: null });
        await mongoose.disconnect();
    }
}

seedBooks();