// Sample dress data - 30+ dresses
const dresses = [
    // Fancy Dresses
    { id: 1, name: "Princess Elsa Gown", category: "fancy", size: "Small", color: "Blue & White", image: "https://via.placeholder.com/400x300/1e3a8a/ffffff?text=Princess+Elsa+Gown" },
    { id: 2, name: "Superman Costume", category: "fancy", size: "Medium", color: "Blue & Red", image: "https://via.placeholder.com/400x300/1e3a8a/ffffff?text=Superman+Costume" },
    { id: 3, name: "Batman Suit", category: "fancy", size: "Large", color: "Black", image: "https://via.placeholder.com/400x300/1e3a8a/ffffff?text=Batman+Suit" },
    { id: 4, name: "Wonder Woman Outfit", category: "fancy", size: "Medium", color: "Red & Gold", image: "https://via.placeholder.com/400x300/1e3a8a/ffffff?text=Wonder+Woman" },
    { id: 5, name: "Fairy Princess Dress", category: "fancy", size: "Small", color: "Pink & Purple", image: "https://via.placeholder.com/400x300/1e3a8a/ffffff?text=Fairy+Princess" },
    
    // Regional Dresses
    { id: 6, name: "Rajasthani Ghagra Choli", category: "regional", size: "Medium", color: "Red & Gold", image: "https://via.placeholder.com/400x300/d4af37/ffffff?text=Rajasthani+Ghagra" },
    { id: 7, name: "Punjabi Suit", category: "regional", size: "Large", color: "Green & Yellow", image: "https://via.placeholder.com/400x300/d4af37/ffffff?text=Punjabi+Suit" },
    { id: 8, name: "Gujarati Chaniya Choli", category: "regional", size: "Small", color: "Orange & Red", image: "https://via.placeholder.com/400x300/d4af37/ffffff?text=Gujarati+Chaniya" },
    { id: 9, name: "Maharashtrian Nauvari Saree", category: "regional", size: "Medium", color: "Green & Gold", image: "https://via.placeholder.com/400x300/d4af37/ffffff?text=Nauvari+Saree" },
    { id: 10, name: "Bengali Saree", category: "regional", size: "Large", color: "Red & White", image: "https://via.placeholder.com/400x300/d4af37/ffffff?text=Bengali+Saree" },
    { id: 11, name: "Tamilian Pattu Saree", category: "regional", size: "Medium", color: "Gold & Maroon", image: "https://via.placeholder.com/400x300/d4af37/ffffff?text=Pattu+Saree" },
    
    // Cultural Dresses
    { id: 12, name: "Classical Dance Costume", category: "cultural", size: "Medium", color: "Red & Gold", image: "https://via.placeholder.com/400x300/1e3a8a/ffffff?text=Classical+Dance" },
    { id: 13, name: "Bharatanatyam Costume", category: "cultural", size: "Small", color: "Green & Gold", image: "https://via.placeholder.com/400x300/1e3a8a/ffffff?text=Bharatanatyam" },
    { id: 14, name: "Kathak Costume", category: "cultural", size: "Medium", color: "Pink & Silver", image: "https://via.placeholder.com/400x300/1e3a8a/ffffff?text=Kathak+Costume" },
    { id: 15, name: "Folk Dance Outfit", category: "cultural", size: "Large", color: "Multi-color", image: "https://via.placeholder.com/400x300/1e3a8a/ffffff?text=Folk+Dance" },
    
    // Religious Dresses
    { id: 16, name: "Radha Krishna Costume", category: "religious", size: "Medium", color: "Blue & Yellow", image: "https://via.placeholder.com/400x300/d4af37/ffffff?text=Radha+Krishna" },
    { id: 17, name: "Lord Shiva Attire", category: "religious", size: "Large", color: "White & Blue", image: "https://via.placeholder.com/400x300/d4af37/ffffff?text=Lord+Shiva" },
    { id: 18, name: "Goddess Durga Costume", category: "religious", size: "Medium", color: "Red & Gold", image: "https://via.placeholder.com/400x300/d4af37/ffffff?text=Goddess+Durga" },
    { id: 19, name: "Hanuman Costume", category: "religious", size: "Large", color: "Orange & Red", image: "https://via.placeholder.com/400x300/d4af37/ffffff?text=Hanuman+Costume" },
    { id: 20, name: "Ganesha Attire", category: "religious", size: "Medium", color: "Yellow & Red", image: "https://via.placeholder.com/400x300/d4af37/ffffff?text=Ganesha+Attire" },
    
    // Sherwanis
    { id: 21, name: "Royal Blue Sherwani", category: "sherwani", size: "Large", color: "Royal Blue", image: "https://via.placeholder.com/400x300/1e3a8a/ffffff?text=Royal+Blue+Sherwani" },
    { id: 22, name: "Gold Embroidered Sherwani", category: "sherwani", size: "Medium", color: "Cream & Gold", image: "https://via.placeholder.com/400x300/d4af37/ffffff?text=Gold+Sherwani" },
    { id: 23, name: "Maroon Wedding Sherwani", category: "sherwani", size: "Large", color: "Maroon & Gold", image: "https://via.placeholder.com/400x300/1e3a8a/ffffff?text=Maroon+Sherwani" },
    { id: 24, name: "White Sherwani", category: "sherwani", size: "Medium", color: "White & Gold", image: "https://via.placeholder.com/400x300/ffffff/1e3a8a?text=White+Sherwani" },
    { id: 25, name: "Black Sherwani", category: "sherwani", size: "Large", color: "Black & Silver", image: "https://via.placeholder.com/400x300/333333/ffffff?text=Black+Sherwani" },
    
    // Lehengas
    { id: 26, name: "Red Bridal Lehenga", category: "lehenga", size: "Medium", color: "Red & Gold", image: "https://via.placeholder.com/400x300/d4af37/ffffff?text=Red+Bridal+Lehenga" },
    { id: 27, name: "Pink Lehenga", category: "lehenga", size: "Small", color: "Pink & Silver", image: "https://via.placeholder.com/400x300/1e3a8a/ffffff?text=Pink+Lehenga" },
    { id: 28, name: "Blue Lehenga", category: "lehenga", size: "Medium", color: "Blue & Gold", image: "https://via.placeholder.com/400x300/1e3a8a/ffffff?text=Blue+Lehenga" },
    { id: 29, name: "Green Lehenga", category: "lehenga", size: "Large", color: "Green & Gold", image: "https://via.placeholder.com/400x300/d4af37/ffffff?text=Green+Lehenga" },
    { id: 30, name: "Maroon Lehenga", category: "lehenga", size: "Medium", color: "Maroon & Gold", image: "https://via.placeholder.com/400x300/1e3a8a/ffffff?text=Maroon+Lehenga" },
    { id: 31, name: "Peach Lehenga", category: "lehenga", size: "Small", color: "Peach & Gold", image: "https://via.placeholder.com/400x300/d4af37/ffffff?text=Peach+Lehenga" },
    
    // Jewellery
    { id: 32, name: "Kundan Necklace Set", category: "jewellery", size: "One Size", color: "Gold & Red", image: "https://via.placeholder.com/400x300/d4af37/ffffff?text=Kundan+Set" },
    { id: 33, name: "Polki Jewellery Set", category: "jewellery", size: "One Size", color: "Gold & White", image: "https://via.placeholder.com/400x300/d4af37/ffffff?text=Polki+Set" },
    { id: 34, name: "Temple Jewellery Set", category: "jewellery", size: "One Size", color: "Gold", image: "https://via.placeholder.com/400x300/d4af37/ffffff?text=Temple+Jewellery" },
    { id: 35, name: "Antique Necklace Set", category: "jewellery", size: "One Size", color: "Gold & Green", image: "https://via.placeholder.com/400x300/d4af37/ffffff?text=Antique+Set" }
];

// State management
let currentFilter = 'all';
let searchQuery = '';

// DOM Elements
const dressesGrid = document.getElementById('dressesGrid');
const filterButtons = document.querySelectorAll('.filter-btn');
const searchInput = document.getElementById('searchInput');
const modal = document.getElementById('dressModal');
const modalBody = document.getElementById('modalBody');
const closeModal = document.querySelector('.close-modal');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const contactForm = document.getElementById('contactForm');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderDresses();
    setupEventListeners();
});

// Event Listeners
function setupEventListeners() {
    // Filter buttons
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentFilter = btn.dataset.category;
            renderDresses();
        });
    });

    // Search input
    searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value.toLowerCase();
        renderDresses();
    });

    // Modal close
    closeModal.addEventListener('click', () => {
        modal.style.display = 'none';
    });

    // Close modal on outside click
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });

    // Mobile menu toggle
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });

    // Smooth scroll for nav links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                navMenu.classList.remove('active');
            }
        });
    });

    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        const navbar = document.getElementById('navbar');
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.2)';
        } else {
            navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
        }
    });

    // Contact form submission
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactForm);
    }
}

// Render dresses based on filter and search
function renderDresses() {
    let filteredDresses = dresses;

    // Apply category filter
    if (currentFilter !== 'all') {
        filteredDresses = filteredDresses.filter(dress => 
            dress.category === currentFilter
        );
    }

    // Apply search filter
    if (searchQuery) {
        filteredDresses = filteredDresses.filter(dress =>
            dress.name.toLowerCase().includes(searchQuery)
        );
    }

    // Render
    if (filteredDresses.length === 0) {
        dressesGrid.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; padding: 3rem; color: #666;">
                <h3>No dresses found</h3>
                <p>Try adjusting your search or filter criteria</p>
            </div>
        `;
        return;
    }

    dressesGrid.innerHTML = filteredDresses.map(dress => `
        <div class="dress-card">
            <div class="dress-image">
                <img src="${dress.image}" alt="${dress.name}" loading="lazy">
            </div>
            <div class="dress-info">
                <h3 class="dress-title">${dress.name}</h3>
                <div class="dress-details">
                    <span><strong>Size:</strong> ${dress.size}</span>
                    <span><strong>Color:</strong> ${dress.color}</span>
                </div>
                <button class="view-details-btn" onclick="openModal(${dress.id})">
                    View Details
                </button>
            </div>
        </div>
    `).join('');
}

// Open modal with dress details
function openModal(dressId) {
    const dress = dresses.find(d => d.id === dressId);
    if (!dress) return;

    modalBody.innerHTML = `
        <img src="${dress.image}" alt="${dress.name}" class="modal-dress-image">
        <h2 class="modal-dress-title">${dress.name}</h2>
        <div class="modal-dress-details">
            <p><strong>Category:</strong> ${dress.category.charAt(0).toUpperCase() + dress.category.slice(1)}</p>
            <p><strong>Size:</strong> ${dress.size}</p>
            <p><strong>Color:</strong> ${dress.color}</p>
            <p><strong>Description:</strong> Premium quality ${dress.category} dress perfect for your special occasion. Available for rental with complete accessories.</p>
        </div>
        <div class="rental-form">
            <h3>Request Rental</h3>
            <form id="rentalForm" action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
                <input type="hidden" name="dress_name" value="${dress.name}">
                <input type="text" name="name" placeholder="Your Name" required>
                <input type="tel" name="phone" placeholder="Your Phone" required>
                <input type="email" name="email" placeholder="Your Email" required>
                <input type="text" name="dress" value="${dress.name}" readonly>
                <select name="size" required>
                    <option value="">Select Size</option>
                    <option value="${dress.size}" ${dress.size === dress.size ? 'selected' : ''}>${dress.size}</option>
                    <option value="Small">Small</option>
                    <option value="Medium">Medium</option>
                    <option value="Large">Large</option>
                </select>
                <input type="date" name="event_date" placeholder="Event Date" required>
                <input type="text" name="occasion" placeholder="Occasion (e.g., Wedding, Party)" required>
                <button type="submit">Submit Rental Request</button>
            </form>
            <a href="https://wa.me/919214973600?text=I want to rent ${encodeURIComponent(dress.name)}" 
               class="whatsapp-rental-btn" target="_blank" rel="noopener noreferrer">
                Contact via WhatsApp
            </a>
        </div>
    `;

    modal.style.display = 'block';

    // Handle rental form submission
    const rentalForm = document.getElementById('rentalForm');
    if (rentalForm) {
        rentalForm.addEventListener('submit', handleRentalForm);
    }
}

// Handle contact form submission
function handleContactForm(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    
    // You can replace this with Formspree endpoint
    // For now, we'll use Formspree
    fetch(e.target.action, {
        method: 'POST',
        body: formData,
        headers: {
            'Accept': 'application/json'
        }
    })
    .then(response => {
        if (response.ok) {
            alert('Thank you! Your message has been sent successfully.');
            e.target.reset();
        } else {
            alert('There was an error sending your message. Please try again or contact us directly.');
        }
    })
    .catch(error => {
        console.error('Error:', error);
        alert('There was an error sending your message. Please try again or contact us directly.');
    });
}

// Handle rental form submission
function handleRentalForm(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    
    // You can replace this with Formspree endpoint
    fetch(e.target.action, {
        method: 'POST',
        body: formData,
        headers: {
            'Accept': 'application/json'
        }
    })
    .then(response => {
        if (response.ok) {
            alert('Thank you! Your rental request has been submitted. We will contact you soon.');
            modal.style.display = 'none';
        } else {
            alert('There was an error submitting your request. Please try again or contact us via WhatsApp.');
        }
    })
    .catch(error => {
        console.error('Error:', error);
        alert('There was an error submitting your request. Please try again or contact us via WhatsApp.');
    });
}

// Make openModal available globally
window.openModal = openModal;

