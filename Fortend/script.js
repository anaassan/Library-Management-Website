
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

// ADD NEW BOOK

const bookForm = document.getElementById("bookForm");

if (bookForm) {
    bookForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const title = document.getElementById("title").value;
        const author = document.getElementById("author").value;
        const category = document.getElementById("category").value;
        const year = document.getElementById("year").value;
        const image = document.getElementById("image").value;

        const newBook = {
            title,
            author,
            category,
            year,
            image
        };

        let books = JSON.parse(localStorage.getItem("books")) || [];

        books.push(newBook);

        localStorage.setItem("books", JSON.stringify(books));

        document.getElementById("message").textContent =
            "Book added successfully!";

        bookForm.reset();
    });
}

}
