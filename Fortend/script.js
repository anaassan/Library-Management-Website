
console.log("BookNest JavaScript is Working!");

// API URL
const API_URL = "http://localhost:5000/api/books";

// ===============================
// GET BOOKS FROM MONGODB
// ===============================

async function getBooksFromAPI() {
    const response = await fetch(API_URL);

    if (!response.ok) {
        throw new Error("Cannot connect to Books API");
    }

    const books = await response.json();

    if (!Array.isArray(books)) {
        throw new Error("Books data is not valid");
    }

    return books;
}

// ===============================
// SEARCH BOOKS
// ===============================

function searchBooks() {
    const input = document.getElementById("searchInput");
    if (!input) return;

    const searchValue = input.value.toLowerCase();
    const books = document.querySelectorAll(".book-card");

    books.forEach(book => {
        const text = book.textContent.toLowerCase();

        book.style.display = text.includes(searchValue)
            ? ""
            : "none";
    });
}

// ===============================
// FILTER BOOKS
// ===============================

function filterBooks(category) {
    const books = document.querySelectorAll(".book-card");

    books.forEach(book => {
        const bookCategory =
            (book.dataset.category || "").toLowerCase();

        book.style.display =
            category === "all" ||
            bookCategory === category.toLowerCase()
                ? ""
                : "none";
    });
}

// ===============================
// ADD NEW BOOK
// ===============================

const bookForm = document.getElementById("bookForm");

if (bookForm) {
    bookForm.addEventListener("submit", async function(event) {
        event.preventDefault();

        const message = document.getElementById("message");
        const yearValue = document.getElementById("year").value;

        const newBook = {
            title: document.getElementById("title").value.trim(),
            author: document.getElementById("author").value.trim(),
            category: document.getElementById("category").value,
            year: yearValue ? Number(yearValue) : undefined,
            image: document.getElementById("image").value.trim()
        };

        try {
            const response = await fetch(API_URL, {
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

            message.textContent = "Book added successfully!";
            message.style.color = "#16a34a";

            bookForm.reset();

        } catch (error) {
            message.textContent = "Error: " + error.message;
            message.style.color = "#dc2626";

            console.error("Add Book Error:", error);
        }
    });
}

// ===============================
// DISPLAY BOOKS
// ===============================

async function loadBooks() {
    const booksContainer =
        document.getElementById("booksContainer");

    if (!booksContainer) return;

    try {
        booksContainer.innerHTML = "<p>Loading books...</p>";

        const books = await getBooksFromAPI();

        booksContainer.innerHTML = "";

        if (books.length === 0) {
            booksContainer.textContent = "No books available.";
            return;
        }

        books.forEach(book => {
            const card = document.createElement("div");
            card.className = "book-card";
            card.dataset.category = book.category || "";

            // BOOK IMAGE
            if (book.image) {
                const img = document.createElement("img");

                img.src = book.image.startsWith("http")
                    ? book.image
                    : book.image.startsWith("images/")
                        ? book.image
                        : "images/" + book.image;

                img.alt = book.title;
                img.className = "book-image";

                card.appendChild(img);
            }

            // BOOK INFORMATION
            const info = document.createElement("div");
            info.className = "book-info";

            const category = document.createElement("span");
            category.textContent = book.category;

            const title = document.createElement("h3");
            title.textContent = book.title;

            const author = document.createElement("p");
            author.textContent = "Author: " + book.author;

            const year = document.createElement("p");
            year.textContent = "Year: " + (book.year || "Not specified");

            const available = document.createElement("p");
            available.textContent =
                "Available Copies: " +
                (book.availableCopies ?? book.quantity ?? 1);

            info.appendChild(category);
            info.appendChild(title);
            info.appendChild(author);
            info.appendChild(year);
            info.appendChild(available);

            card.appendChild(info);

            // EDIT BUTTON
            const editBtn = document.createElement("button");
            editBtn.textContent = "Edit Book";
            editBtn.className = "edit-btn";

            editBtn.addEventListener("click", async function() {
                const newTitle = prompt(
                    "Enter new book title:", book.title
                );
                if (newTitle === null || !newTitle.trim()) return;

                const newAuthor = prompt(
                    "Enter new author:", book.author
                );
                if (newAuthor === null || !newAuthor.trim()) return;

                const newCategory = prompt(
                    "Enter category:", book.category
                );
                if (newCategory === null || !newCategory.trim()) return;

                const newYear = prompt(
                    "Enter publication year:", book.year || ""
                );
                if (newYear === null) return;

                const newImage = prompt(
                    "Enter image URL:", book.image || ""
                );
                if (newImage === null) return;

                const updatedBook = {
                    title: newTitle.trim(),
                    author: newAuthor.trim(),
                    category: newCategory.trim().toLowerCase(),
                    year: newYear.trim()
                        ? Number(newYear)
                        : undefined,
                    image: newImage.trim()
                };

                try {
                    const response = await fetch(
                        `${API_URL}/${book._id}`,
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
                        throw new Error(
                            result.message || "Failed to update book"
                        );
                    }

                    alert("Book updated successfully!");
                    await loadBooks();

                } catch (error) {
                    console.error("Edit Book Error:", error);
                    alert("Error: " + error.message);
                }
            });

            card.appendChild(editBtn);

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
                        `${API_URL}/${book._id}`,
                        { method: "DELETE" }
                    );

                    if (!response.ok) {
                        throw new Error("Failed to delete book");
                    }

                    alert("Book deleted successfully!");
                    await loadBooks();

                } catch (error) {
                    console.error("Delete Book Error:", error);
                    alert("Error: " + error.message);
                }
            });

            card.appendChild(deleteBtn);

            // VIEW DETAILS BUTTON
            const detailsBtn = document.createElement("button");
            detailsBtn.textContent = "View Details";
            detailsBtn.className = "details-btn";

            detailsBtn.addEventListener("click", function() {
                window.location.href =
                    `book-details.html?id=${book._id}`;
            });

            card.appendChild(detailsBtn);

            booksContainer.appendChild(card);
        });

    } catch (error) {
        booksContainer.textContent = "Unable to load books.";
        console.error("Books Error:", error);
    }
}

// ===============================
// DASHBOARD STATISTICS
// ===============================

async function loadDashboardStats() {
    const totalBooksElement =
        document.getElementById("totalBooks");

    const totalCategoriesElement =
        document.getElementById("totalCategories");

    const latestBooksElement =
        document.getElementById("latestBooks");

    if (!totalBooksElement) return;

    try {
        const books = await getBooksFromAPI();

        const categories = [
            ...new Set(
                books.map(book =>
                    book.category?.trim().toLowerCase()
                ).filter(Boolean)
            )
        ];

        totalBooksElement.textContent = books.length;
        totalCategoriesElement.textContent = categories.length;
        latestBooksElement.textContent =
            Math.min(books.length, 5);

    } catch (error) {
        console.error("Dashboard Error:", error);

        totalBooksElement.textContent = "!";
        totalCategoriesElement.textContent = "!";
        latestBooksElement.textContent = "!";
    }
}

// ===============================
// RECENT BOOKS
// ===============================

async function loadRecentBooks() {
    const container =
        document.getElementById("recentBooksContainer");

    if (!container) return;

    try {
        container.innerHTML =
            "<p>Loading recent books...</p>";

        const books = await getBooksFromAPI();

        const recentBooks = [...books].sort((a, b) =>
            new Date(b.createdAt || 0) -
            new Date(a.createdAt || 0)
        );

        container.innerHTML = "";

        if (recentBooks.length === 0) {
            container.textContent = "No books available yet.";
            return;
        }

        recentBooks.forEach(book => {
            const card = document.createElement("div");
            card.className = "recent-book-card";

            if (book.image) {
                const img = document.createElement("img");

                img.src = book.image.startsWith("http")
                    ? book.image
                    : book.image.startsWith("images/")
                        ? book.image
                        : "images/" + book.image;

                img.alt = book.title;
                img.className = "recent-book-image";

                card.appendChild(img);
            }

            const title = document.createElement("h3");
            title.textContent = book.title;

            const author = document.createElement("p");
            author.textContent = "Author: " + book.author;

            const category = document.createElement("p");
            category.textContent = "Category: " + book.category;

            const year = document.createElement("p");
            year.textContent =
                "Year: " + (book.year || "Not specified");

            card.appendChild(title);
            card.appendChild(author);
            card.appendChild(category);
            card.appendChild(year);

            container.appendChild(card);
        });

    } catch (error) {
        console.error("Recent Books Error:", error);
        container.textContent = "Unable to load recent books.";
    }
}

// ===============================
// BOOK DETAILS PAGE
// ===============================

async function loadBookDetails() {
    const container =
        document.getElementById("bookDetails");

    if (!container) return;

    const params = new URLSearchParams(window.location.search);
    const bookId = params.get("id");

    if (!bookId) {
        container.textContent = "Book ID not found.";
        return;
    }

    try {
        const response = await fetch(`${API_URL}/${bookId}`);

        if (!response.ok) {
            throw new Error("Book not found");
        }

        const book = await response.json();

        const quantity = book.quantity ?? 1;
        const availableCopies =
            book.availableCopies ?? quantity;

        const imagePath = book.image
            ? book.image.startsWith("http")
                ? book.image
                : book.image.startsWith("images/")
                    ? book.image
                    : "images/" + book.image
            : "";

        container.innerHTML = `
            <div class="book-details-card">

                ${imagePath ? `
                    <img src="${imagePath}" alt="${book.title}">
                ` : ""}

                <div class="book-details-info">

                    <h1>${book.title}</h1>

                    <p><strong>Author:</strong> ${book.author}</p>

                    <p><strong>Category:</strong> ${book.category}</p>

                    <p><strong>Publication Year:</strong>
                        ${book.year || "Not specified"}
                    </p>

                    <p><strong>Book ID:</strong> ${book._id}</p>

                    <p><strong>Total Copies:</strong> ${quantity}</p>

                    <p><strong>Available Copies:</strong>
                        ${availableCopies}
                    </p>

                    <div class="borrow-return-buttons">

                        <button
                            class="borrow-btn"
                            onclick="borrowBook('${book._id}')"
                            ${availableCopies <= 0 ? "disabled" : ""}
                        >
                            Borrow Book
                        </button>

                        <button
                            class="return-btn"
                            onclick="returnBook('${book._id}')"
                            ${availableCopies >= quantity ? "disabled" : ""}
                        >
                            Return Book
                        </button>

                    </div>

                </div>
            </div>
        `;

    } catch (error) {
        console.error("Book Details Error:", error);
        container.textContent =
            "Unable to load book details.";
    }
}

// ===============================
// BORROW BOOK
// ===============================

async function borrowBook(bookId) {
    try {
        const response = await fetch(
            `${API_URL}/${bookId}/borrow`,
            { method: "POST" }
        );

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Borrow failed");
        }

        alert("Book borrowed successfully!");
        await loadBookDetails();

    } catch (error) {
        alert("Borrow Error: " + error.message);
    }
}

// ===============================
// RETURN BOOK
// ===============================

async function returnBook(bookId) {
    try {
        const response = await fetch(
            `${API_URL}/${bookId}/return`,
            { method: "POST" }
        );

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Return failed");
        }

        alert("Book returned successfully!");
        await loadBookDetails();

    } catch (error) {
        alert("Return Error: " + error.message);
    }
}

// ===============================
// LOAD PAGE DATA
// ===============================

loadBooks();
loadDashboardStats();
loadRecentBooks();
loadBookDetails();
