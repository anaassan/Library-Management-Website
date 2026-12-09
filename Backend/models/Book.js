
const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true
        },

        author: {
            type: String,
            required: true
        },

        category: {
            type: String,
            required: true
        },

        year: {
            type: Number
        },

        image: {
            type: String
        },

        quantity: {
            type: Number,
            required: true,
            default: 1,
            min: 0
        },

        availableCopies: {
            type: Number,
            required: true,
            default: 1,
            min: 0
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Book", bookSchema);
