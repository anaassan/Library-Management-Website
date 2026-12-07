
// Search Books
function searchBooks() {
    const input = document
        .getElementById("searchInput")
        .value.toLowerCase();

    const books = document.querySelectorAll(".book-card");

    books.forEach(book => {
        const title = book.querySelector("h3").textContent.toLowerCase();
        const author = book.querySelector(".book-info p").textContent.toLowerCase();

        if (title.includes(input) || author.includes(input)) {
            book.style.display = "block";
        } else {
            book.style.display = "none";
        }
    });
}

// Filter Books
function filterBooks(category) {
    const books = document.querySelectorAll(".book-card");

    books.forEach(book => {
        if (category === "all" || book.dataset.category === category) {
            book.style.display = "block";
        } else {
            book.style.display = "none";
        }
    });
}
