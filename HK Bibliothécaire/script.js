// Données des livres
const booksData = {
    free: [	
        {
            id: 1,
            title: "Le Petit Prince",
            author: "Antoine de Saint-Exupéry",
            cover: "images/le-petit-prince.jpg",
            file: "livres/le-petit-prince.pdf",
            type: "pdf"
        },
        {
            id: 2,
            title: "Les Misérables",
            author: "Victor Hugo",
            cover: "images/les-miserables.jpg",
            file: "livres/les-miserables.pdf",
            type: "pdf"
        },
        {
            id: 3,
            title: "Madame Bovary",
            author: "Gustave Flaubert",
            cover: "images/madame-bovary.jpg",
            file: "livres/madame-bovary.docx",
            type: "word"
        },
        {
            id: 4,
            title: "L'Étranger",
            author: "Albert Camus",
            cover: "images/letranger.jpg",
            file: "livres/letranger.pdf",
            type: "pdf"
        }
    ],
    paid: [
        {
            id: 101,
            title: "Harry Potter à l'École des Sorciers",
            author: "J.K. Rowling",
            cover: "images/harry-potter.jpg",
            file: "livres/harry-potter.pdf",
            password: "HP123magic",
            type: "pdf"
        },
        {
            id: 102,
            title: "Le Seigneur des Anneaux",
            author: "J.R.R. Tolkien",
            cover: "images/seigneur-anneaux.jpg",
            file: "livres/seigneur-anneaux.pdf",
            password: "LOTR456ring",
            type: "pdf"
        },
        {
            id: 103,
            title: "1984",
            author: "George Orwell",
            cover: "images/1984.jpg",
            file: "livres/1984.docx",
            password: "BIGBROTHER",
            type: "word"
        },
        {
            id: 104,
            title: "Dune",
            author: "Frank Herbert",
            cover: "images/dune.jpg",
            file: "livres/dune.pdf",
            password: "SPICE789",
            type: "pdf"
        }
    ]
};

// État de l'application
let currentBook = null;

// Initialisation
document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
    renderBooks();
    initializeModals();
});

// Navigation
function initializeNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.section');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            
            // Mettre à jour les sections actives
            sections.forEach(section => {
                section.classList.remove('active');
                if (section.id === targetId) {
                    section.classList.add('active');
                }
            });

            // Mettre à jour la navigation
            navLinks.forEach(navLink => navLink.classList.remove('active'));
            this.classList.add('active');
        });
    });
}

// Rendu des livres
function renderBooks() {
    renderFreeBooks();
    renderPaidBooks();
}

function renderFreeBooks() {
    const freeBooksGrid = document.getElementById('free-books-grid');
    
    booksData.free.forEach(book => {
        const bookCard = createBookCard(book, false);
        freeBooksGrid.appendChild(bookCard);
    });
}

function renderPaidBooks() {
    const paidBooksGrid = document.getElementById('paid-books-grid');
    
    booksData.paid.forEach(book => {
        const bookCard = createBookCard(book, true);
        paidBooksGrid.appendChild(bookCard);
    });
}

function createBookCard(book, isPaid) {
    const bookCard = document.createElement('div');
    bookCard.className = 'book-card';
    
    bookCard.innerHTML = `
        <img src="${book.cover}" alt="${book.title}" class="book-cover" onerror="this.src='data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTUwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDE1MCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIxNTAiIGhlaWdodD0iMjAwIiBmaWxsPSIjRjNGNEY2Ii8+CjxwYXRoIGQ9Ik03NSA1MEw5MCA3NUg2MFYxMjVINzVWMTM1SDkwVjEyNUgxMDBWMTE1SDExMFYxMjVIMTIwVjExNUgxMzBWMTI1SDE0MFYxMTVIMTUwVjEyNUgxNjBWMTE1SDE3MFYxMjVIMTgwVjExNUgxOTBWMTI1SDIwMFY3NUgxNzBWNTBIMTUwVjQwSDE0MFYzMEgxMzBWMjBIMTIwVjEwSDExMFYyMEgxMDBWMzBIOTBWNDBIODBWNTBINzVaTTc1IDYwVjcwSDg1VjYwSDc1Wk03NSA4MFY5MEg4NVY4MEg3NVpNNzUgMTAwVjExMEg4NVYxMDBINzVaTTc1IDEyMFYxMzBIOThWMTIwSDc1Wk04NSAxMzBWMTAwSDk1VjEzMEg4NVpNODUgOTBWNzBIOTVWOTBIODVaTTg1IDYwVjQwSDk1VjYwSDg1Wk03NSA0MFYzMEg4NVY0MEg3NVpNNzUgMjBWMTAuMDAwMUg4NVYyMEg3NVoiIGZpbGw9IiNCODhCOUIiLz4KPC9zdmc+'">
        <h3 class="book-title">${book.title}</h3>
        <p class="book-author">${book.author}</p>
        <button class="btn btn-primary read-btn" data-book-id="${book.id}">
            ${isPaid ? 'Lire maintenant' : 'Lire maintenant'}
        </button>
    `;
    
    // Ajouter l'événement de clic
    const readBtn = bookCard.querySelector('.read-btn');
    readBtn.addEventListener('click', function() {
        if (isPaid) {
            openPasswordModal(book);
        } else {
            openBook(book);
        }
    });
    
    return bookCard;
}

// Gestion des modals
function initializeModals() {
    const passwordModal = document.getElementById('password-modal');
    const pdfViewer = document.getElementById('pdf-viewer');
    const closeButtons = document.querySelectorAll('.close');
    
    // Fermer les modals
    closeButtons.forEach(button => {
        button.addEventListener('click', function() {
            if (this.classList.contains('close-pdf')) {
                pdfViewer.style.display = 'none';
            } else {
                passwordModal.style.display = 'none';
                resetPasswordModal();
            }
        });
    });
    
    // Fermer en cliquant en dehors
    window.addEventListener('click', function(e) {
        if (e.target === passwordModal) {
            passwordModal.style.display = 'none';
            resetPasswordModal();
        }
        if (e.target === pdfViewer) {
            pdfViewer.style.display = 'none';
        }
    });
    
    // Soumission du mot de passe
    document.getElementById('submit-password').addEventListener('click', validatePassword);
    document.getElementById('password-input').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            validatePassword();
        }
    });
}

// Modal de mot de passe
function openPasswordModal(book) {
    currentBook = book;
    const modal = document.getElementById('password-modal');
    const titleElement = document.getElementById('book-title-modal');
    
    titleElement.textContent = book.title;
    modal.style.display = 'block';
    document.getElementById('password-input').focus();
}

function resetPasswordModal() {
    document.getElementById('password-input').value = '';
    document.getElementById('error-message').style.display = 'none';
    currentBook = null;
}

function validatePassword() {
    const passwordInput = document.getElementById('password-input');
    const errorMessage = document.getElementById('error-message');
    const enteredPassword = passwordInput.value.trim();
    
    if (enteredPassword === currentBook.password) {
        document.getElementById('password-modal').style.display = 'none';
        openBook(currentBook);
        resetPasswordModal();
    } else {
        errorMessage.textContent = 'Mot de passe incorrect. Veuillez réessayer.';
        errorMessage.style.display = 'block';
        passwordInput.value = '';
        passwordInput.focus();
    }
}

// Ouvrir un livre
function openBook(book) {
    const pdfViewer = document.getElementById('pdf-viewer');
    const pdfTitle = document.getElementById('pdf-title');
    const pdfFrame = document.getElementById('pdf-frame');
    
    pdfTitle.textContent = book.title;
    
    if (book.type === 'pdf') {
        // Pour les PDF, nous utilisons l'élément iframe
        pdfFrame.src = book.file;
        pdfViewer.style.display = 'block';
    } else if (book.type === 'word') {
        // Pour les fichiers Word, nous utilisons le viewer de Google Docs
        const googleDocsUrl = `https://docs.google.com/gview?url=${encodeURIComponent(window.location.origin + '/' + book.file)}&embedded=true`;
        pdfFrame.src = googleDocsUrl;
        pdfViewer.style.display = 'block';
    }
}

// Gestion des erreurs de chargement d'images
window.addEventListener('error', function(e) {
    if (e.target.tagName === 'IMG') {
        e.target.style.display = 'none';
    }
}, true);
