
console.log("BookNest JavaScript is Working!");

// ===============================
// SEARCH BOOKS
// ===============================
function searchBooks() {
    const input = document.getElementById("searchInput").value.toLowerCase();
    const books = document.querySelectorAll(".book-card");

    books.forEach(book => {
        const title = book.querySelector("h3").textContent.toLowerCase();
        const author = book.querySelector(".book-info p").textContent.toLowerCase();

        book.style.display =
            title.includes(input) || author.includes(input)
                ? "block"
                : "none";
    });
}

// ===============================
// FILTER BOOKS
// ===============================
function filterBooks(category) {
    const books = document.querySelectorAll(".book-card");

    books.forEach(book => {
        book.style.display =
            category === "all" || book.dataset.category === category
                ? "block"
                : "none";
    });
}

// ===============================
// ADD NEW BOOK
// ===============================
const bookForm = document.getElementById("bookForm");

console.log("Book Form:", bookForm);

if (bookForm) {
    bookForm.addEventListener("submit", async function(event) {
        event.preventDefault();

        const newBook = {
            title: document.getElementById("title").value,
            author: document.getElementById("author").value,
            category: document.getElementById("category").value,
            year: Number(document.getElementById("year").value),
            image: document.getElementById("image").value
        };

        try {
            const response = await fetch("http://localhost:5000/api/books", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(newBook)
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || "Failed to add book");
            }

            document.getElementById("message").textContent =
                "Book added successfully!";

            bookForm.reset();

        } catch (error) {
            document.getElementById("message").textContent =
                "Error: " + error.message;

            console.error(error);
        }
    });
}

// ===============================
// DISPLAY BOOKS FROM MONGODB
// ===============================
async function loadBooks() {

    const booksContainer = document.getElementById("booksContainer");

    if (!booksContainer) return;

    try {
        const response = await fetch("http://localhost:5000/api/books");

        const books = await response.json();

        if (!response.ok) {
            throw new Error("Failed to load books");
        }

        booksContainer.innerHTML = "";

        if (books.length === 0) {
            booksContainer.textContent = "No books available.";
            return;
        }

        books.forEach(book => {

            const card = document.createElement("div");
            card.className = "book-card";
            card.dataset.category = book.category;

            const info = document.createElement("div");
            info.className = "book-info";

            const category = document.createElement("span");
            category.textContent = book.category;

            const title = document.createElement("h3");
            title.textContent = book.title;

            const author = document.createElement("p");
            author.textContent = book.author;

            info.appendChild(category);
            info.appendChild(title);
            info.appendChild(author);

            if (book.year) {
                const year = document.createElement("p");
                year.textContent = "Year: " + book.year;
                info.appendChild(year);
            }

            if (book.image && /^https?:\/\//i.test(book.image)) {
                const img = document.createElement("img");
                img.src = book.image;
                img.alt = book.title;
                card.appendChild(img);
            }

            card.appendChild(info);

// DELETE BUTTON
const deleteBtn = document.createElement("button");
deleteBtn.textContent = "Delete Book";
deleteBtn.className = "delete-btn";

deleteBtn.addEventListener("click", async function() {

    const confirmDelete = confirm(
        "Are you sure you want to delete this book?"
    );

    if (!confirmDelete) return;

    try {
        const response = await fetch(
            `http://localhost:5000/api/books/${book._id}`,
            {
                method: "DELETE"
            }
        );

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Failed to delete book");
        }

        card.remove();

        alert("Book deleted successfully!");

    } catch (error) {
        console.error(error);
        alert("Error: " + error.message);
    }
});

card.appendChild(deleteBtn);

booksContainer.appendChild(card);
        });

    } catch (error) {
        booksContainer.textContent = "Unable to load books.";
        console.error("Books Error:", error);
    }
}

// Load books when the page opens
loadBooks();
