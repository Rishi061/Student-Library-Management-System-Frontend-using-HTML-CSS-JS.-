document.addEventListener('DOMContentLoaded', () => {

    // --- MOCK DATA (Simulating a database) ---
    // In a real application, you would fetch this from a server/API.
    const books = [
        {
            id: 1,
            title: "The Great Gatsby",
            author: "F. Scott Fitzgerald",
            cover: "https://images.pexels.com/photos/159866/books-book-pages-read-literature-159866.jpeg?auto=compress&cs=tinysrgb&w=600",
            status: "Available"
        },
        {
            id: 2,
            title: "To Kill a Mockingbird",
            author: "Harper Lee",
            cover: "https://images.pexels.com/photos/415071/pexels-photo-415071.jpeg?auto=compress&cs=tinysrgb&w=600",
            status: "Available"
        },
        {
            id: 3,
            title: "1984",
            author: "George Orwell",
            cover: "https://images.pexels.com/photos/207983/pexels-photo-207983.jpeg?auto=compress&cs=tinysrgb&w=600",
            status: "Issued"
        },
        {
            id: 4,
            title: "Pride and Prejudice",
            author: "Jane Austen",
            cover: "https://images.pexels.com/photos/3358707/pexels-photo-3358707.jpeg?auto=compress&cs=tinysrgb&w=600",
            status: "Available"
        },
        {
            id: 5,
            title: "The Catcher in the Rye",
            author: "J.D. Salinger",
            cover: "https://images.pexels.com/photos/1112048/pexels-photo-1112048.jpeg?auto=compress&cs=tinysrgb&w=600",
            status: "Available"
        },
        {
            id: 6,
            title: "The Lord of the Rings",
            author: "J.R.R. Tolkien",
            cover: "https://images.pexels.com/photos/34594/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=600",
            status: "Issued"
        },
         {
            id: 7,
            title: "Clean Code",
            author: "Robert C. Martin",
            cover: "https://images.pexels.com/photos/68761/books-book-reader-reading-68761.jpeg?auto=compress&cs=tinysrgb&w=600",
            status: "Available"
        },
        {
            id: 8,
            title: "Eloquent JavaScript",
            author: "Marijn Haverbeke",
            cover: "https://images.pexels.com/photos/256450/pexels-photo-256450.jpeg?auto=compress&cs=tinysrgb&w=600",
            status: "Issued"
        },
    ];

    // --- DOM ELEMENT SELECTION ---
    const bookListContainer = document.getElementById('book-list');
    const searchInput = document.getElementById('searchInput');
    const totalBooksStat = document.getElementById('total-books');

    // --- FUNCTIONS ---

    /**
     * Renders a list of books to the page.
     * @param {Array} booksToRender - The array of book objects to display.
     */
    function renderBooks(booksToRender) {
        // Clear the existing book list
        bookListContainer.innerHTML = '';
        
        // Update total books count
        totalBooksStat.textContent = booksToRender.length;

        if (booksToRender.length === 0) {
            bookListContainer.innerHTML = '<p>No books found matching your search.</p>';
            return;
        }

        booksToRender.forEach(book => {
            const isAvailable = book.status === 'Available';
            
            const bookCard = document.createElement('div');
            bookCard.className = 'book-card';
            
            bookCard.innerHTML = `
                <div class="book-cover" style="background-image: url('${book.cover}')"></div>
                <div class="book-info">
                    <h3 class="book-title">${book.title}</h3>
                    <p class="book-author">by ${book.author}</p>
                    <div class="book-status ${isAvailable ? 'status-available' : 'status-issued'}">
                        ${book.status}
                    </div>
                    <button class="action-btn" ${!isAvailable ? 'disabled' : ''}>
                        ${isAvailable ? 'Issue Book' : 'Return Book'}
                    </button>
                </div>
            `;
            
            // Add event listener to the button
            const actionBtn = bookCard.querySelector('.action-btn');
            actionBtn.addEventListener('click', () => {
                handleBookAction(book);
            });

            bookListContainer.appendChild(bookCard);
        });
    }
    
    /**
     * Handles the search functionality by filtering books.
     */
    function handleSearch() {
        const searchTerm = searchInput.value.toLowerCase().trim();
        
        const filteredBooks = books.filter(book => 
            book.title.toLowerCase().includes(searchTerm) ||
            book.author.toLowerCase().includes(searchTerm)
        );
        
        renderBooks(filteredBooks);
    }
    
    /**
     * Simulates issuing or returning a book.
     * @param {Object} book - The book object being actioned on.
     */
    function handleBookAction(book) {
        if (book.status === 'Available') {
            // In a real app, this would be an API call
            alert(`You have successfully issued "${book.title}".`);
            // To see a visual change, you could update the status locally and re-render.
            // For example:
            // book.status = 'Issued';
            // renderBooks(books); // Re-render the list with the updated status
        } else {
            // Similarly, this would be another API call
            alert(`You are attempting to return "${book.title}".`);
        }
    }


    // --- INITIALIZATION & EVENT LISTENERS ---

    // Initial render of all books
    renderBooks(books);
    
    // Add event listener for the search input
    searchInput.addEventListener('input', handleSearch);

});