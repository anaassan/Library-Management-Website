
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

// EDIT BUTTON
const editBtn = document.createElement("button");

editBtn.textContent = "Edit Book";
editBtn.className = "edit-btn";

editBtn.addEventListener("click", async function() {

    const newTitle = prompt("Enter new book title:", book.title);

    if (newTitle === null || newTitle.trim() === "") return;

    const newAuthor = prompt("Enter new author:", book.author);

    if (newAuthor === null || newAuthor.trim() === "") return;

    const newCategory = prompt(
        "Enter category (fiction, science, history, technology):",
        book.category
    );

    if (newCategory === null) return;

    const newYear = prompt("Enter publication year:", book.year || "");

    if (newYear === null) return;

    const newImage = prompt("Enter image URL:", book.image || "");

    if (newImage === null) return;

    const updatedBook = {
        title: newTitle.trim(),
        author: newAuthor.trim(),
        category: newCategory.trim().toLowerCase(),
        year: Number(newYear),
        image: newImage.trim()
    };

    try {
        const response = await fetch(
            `http://localhost:5000/api/books/${book._id}`,
            {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(updatedBook)
            }
        );

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Failed to update book");
        }

        alert("Book updated successfully!");

        loadBooks();

    } catch (error) {
        console.error(error);
        alert("Error: " + error.message);
    }
});

card.appendChild(editBtn);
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
// DASHBOARD STATISTICS

async function loadDashboardStats() {

    try {
        const response = await fetch("http://localhost:5000/api/books");

        const books = await response.json();

        if (!response.ok) {
            throw new Error("Failed to load statistics");
        }

        const totalBooks = books.length;

        const categories = [
            ...new Set(books.map(book => book.category))
        ];

        const latestBooks = books.slice(-5).length;

        document.getElementById("totalBooks").textContent =
            totalBooks;

        document.getElementById("totalCategories").textContent =
            categories.length;

        document.getElementById("latestBooks").textContent =
            latestBooks;

    } catch (error) {
        console.error("Dashboard Error:", error);
    }
}

loadDashboardStats();

// =========================
// RECENT BOOKS
// =========================

async function loadRecentBooks() {
    const container = document.getElementById("recentBooksContainer");

    // Haddii aan joogno page kale, shaqada jooji
    if (!container) return;

    try {
        const response = await fetch("http://localhost:5000/api/books");

        if (!response.ok) {
            throw new Error("Failed to load books");
        }

        const books = await response.json();

        // 5-ta buug ee ugu dambeeyay
        const recentBooks = [...books]
            .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
            .slice(0, 5);

        if (recentBooks.length === 0) {
            container.innerHTML = "<p>No books available yet.</p>";
            return;
        }

        container.innerHTML = recentBooks.map(book => `
            <div class="recent-book-card">
                <h3>${book.title}</h3>
                <p><strong>Author:</strong> ${book.author}</p>
                <p><strong>Category:</strong> ${book.category}</p>
                <p><strong>Year:</strong> ${book.year || "Not specified"}</p>
            </div>
        `).join("");

    } catch (error) {
        console.error("Recent Books Error:", error);
        container.innerHTML = "<p>Unable to load recent books.</p>";
    }
}

loadRecentBooks();

