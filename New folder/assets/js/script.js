// Room Data with Google Images
const roomData = {
  deluxe: {
    title: "Deluxe Double Room",
    price: "$120",
    description: "Experience unparalleled comfort in our Deluxe Double Room. This spacious retreat features a luxurious king-size bed with premium linens, elegant contemporary furnishings, and large windows offering stunning views of our lush tropical gardens. Perfect for couples seeking a romantic getaway or travelers desiring extra space and comfort.",
    size: "35m²",
    guests: "2 Guests",
    bed: "King Size Bed",
    images: [
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    ],
    amenities: [
      "Free High-Speed Wi-Fi",
      "Air Conditioning",
      "Private Bathroom with Rain Shower",
      "Premium Toiletries",
      "Mini Bar with Refreshments",
      "Flat-Screen Smart TV",
      "Safety Deposit Box",
      "Tea/Coffee Making Facilities",
      "Hair Dryer",
      "Iron & Ironing Board (on request)"
    ],
    specialFeatures: [
      "Garden View Balcony",
      "Premium Bedding",
      "Daily Housekeeping",
      "24/7 Room Service",
      "Welcome Drink on Arrival"
    ],
    policies: [
      "Check-in: 2:00 PM",
      "Check-out: 12:00 PM",
      "Free Cancellation 48 hours before arrival",
      "Children under 12 stay free",
      "No pets allowed"
    ]
  },
  family: {
    title: "Family Suite",
    price: "$180",
    description: "Our Family Suite is designed with families in mind, offering separate sleeping and living areas for privacy and comfort. The suite features a master bedroom with a king bed and a separate living area with two single beds. Complete with a kitchenette and dining area, it's perfect for longer stays with children.",
    size: "50m²",
    guests: "4 Guests",
    bed: "King Bed + 2 Single Beds",
    images: [
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    ],
    amenities: [
      "Free High-Speed Wi-Fi",
      "Air Conditioning in both rooms",
      "Private Bathroom with Bathtub",
      "Kitchenette with Microwave & Refrigerator",
      "Dining Table for 4",
      "Two Flat-Screen TVs",
      "Safety Deposit Box",
      "Tea/Coffee Making Facilities",
      "Hair Dryer",
      "Baby Cot Available (on request)"
    ],
    specialFeatures: [
      "Spacious Balcony",
      "Separate Living Area",
      "Kitchenette Facilities",
      "Family Board Games",
      "Children's Welcome Pack"
    ],
    policies: [
      "Check-in: 2:00 PM",
      "Check-out: 12:00 PM",
      "Extra bed available for child",
      "Early check-in subject to availability",
      "Babysitting services available"
    ]
  },
  ocean: {
    title: "Luxury Ocean View Suite",
    price: "$200",
    description: "Indulge in luxury with our Ocean View Suite, offering breathtaking panoramic views of the Indian Ocean. This premium suite features a private terrace, a luxurious king-size bed, and premium amenities including a private Jacuzzi. Wake up to the sound of waves and enjoy spectacular sunsets from your private space.",
    size: "45m²",
    guests: "2 Guests",
    bed: "King Size Bed",
    images: [
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1613977257363-707ba9348227?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    ],
    amenities: [
      "Free High-Speed Wi-Fi",
      "Air Conditioning",
      "Private Bathroom with Jacuzzi",
      "Premium Toiletries & Bathrobes",
      "Mini Bar with Premium Drinks",
      "Flat-Screen Smart TV",
      "Bose Sound System",
      "Nespresso Coffee Machine",
      "Hair Dryer",
      "Iron & Ironing Board"
    ],
    specialFeatures: [
      "Private Ocean View Terrace",
      "In-Room Jacuzzi",
      "Butler Service",
      "Complimentary Champagne on Arrival",
      "Private Check-in/Check-out"
    ],
    policies: [
      "Check-in: 2:00 PM",
      "Check-out: 12:00 PM",
      "Late check-out until 2:00 PM",
      "Complimentary airport transfer (min 3 nights)",
      "Priority restaurant reservations"
    ]
  },
  standard: {
    title: "Standard Double Room",
    price: "$90",
    description: "Our Standard Double Room offers comfort and value in a cozy setting. Perfect for solo travelers or couples, this room features a comfortable double bed, essential amenities, and a peaceful atmosphere. While compact, it includes everything needed for a comfortable stay while exploring Galle.",
    size: "25m²",
    guests: "2 Guests",
    bed: "Double Bed",
    images: [
      "https://images.unsplash.com/photo-1584132915807-fd1f5fbc078f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    ],
    amenities: [
      "Free Wi-Fi",
      "Air Conditioning",
      "Private Bathroom with Shower",
      "Basic Toiletries",
      "Flat-Screen TV",
      "Safety Deposit Box",
      "Tea/Coffee Making Facilities",
      "Hair Dryer",
      "Desk Area",
      "Closet Space"
    ],
    specialFeatures: [
      "Garden or Pool View",
      "Daily Housekeeping",
      "Complimentary Breakfast",
      "24/7 Reception",
      "Tour Desk Assistance"
    ],
    policies: [
      "Check-in: 2:00 PM",
      "Check-out: 12:00 PM",
      "Free Cancellation 24 hours before arrival",
      "No smoking room",
      "Extra bed not available"
    ]
  },
  twin: {
    title: "Twin Room",
    price: "$95",
    description: "Perfect for friends or colleagues traveling together, our Twin Room features two comfortable single beds with separate bedding. The room includes a work desk and ample storage space, making it ideal for both leisure and business travelers.",
    size: "30m²",
    guests: "2 Guests",
    bed: "Two Single Beds",
    images: [
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    ],
    amenities: [
      "Free High-Speed Wi-Fi",
      "Air Conditioning",
      "Private Bathroom with Shower",
      "Basic Toiletries",
      "Flat-Screen TV",
      "Safety Deposit Box",
      "Tea/Coffee Making Facilities",
      "Hair Dryer",
      "Work Desk with Lamp",
      "Individual Bedside Tables"
    ],
    specialFeatures: [
      "Quiet Location",
      "Work-Friendly Environment",
      "Individual Reading Lights",
      "Separate Storage Areas",
      "Room Service Available"
    ],
    policies: [
      "Check-in: 2:00 PM",
      "Check-out: 12:00 PM",
      "Free Cancellation 48 hours before arrival",
      "Early check-in possible",
      "Business services available"
    ]
  }
};

// Initialize AOS Animation
AOS.init({
  duration: 1000,
  once: true,
  offset: 100,
  disable: 'mobile'
});

// Preloader
window.addEventListener('load', function() {
  const preloader = document.querySelector('.preloader');
  if (preloader) {
    setTimeout(function() {
      preloader.classList.add('hidden');
    }, 1000);
  }
});

// Navbar scroll effect
window.addEventListener('scroll', function() {
  const navbar = document.getElementById('mainNav');
  if (navbar) {
    if (window.scrollY > 100) {
      navbar.classList.add('navbar-scrolled');
    } else {
      navbar.classList.remove('navbar-scrolled');
    }
  }
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const targetId = this.getAttribute('href');
    if (targetId === '#' || targetId.includes('http')) return;
    
    e.preventDefault();
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      window.scrollTo({
        top: targetElement.offsetTop - 80,
        behavior: 'smooth'
      });
    }
  });
});

// Set min dates for booking widget
function setupBookingDates() {
  const today = new Date().toISOString().split('T')[0];
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const tomorrowStr = tomorrow.toISOString().split('T')[0];
  
  const checkinInputs = document.querySelectorAll('input[placeholder="Check-in"]');
  const checkoutInputs = document.querySelectorAll('input[placeholder="Check-out"]');
  
  checkinInputs.forEach(input => {
    if (input.type === 'date') {
      input.min = today;
      input.value = today;
      
      input.addEventListener('change', function() {
        const checkout = input.closest('.row').querySelector('input[placeholder="Check-out"]');
        if (checkout) {
          const checkinDate = new Date(this.value);
          const minCheckout = new Date(checkinDate);
          minCheckout.setDate(checkinDate.getDate() + 1);
          checkout.min = minCheckout.toISOString().split('T')[0];
          
          if (new Date(checkout.value) <= checkinDate) {
            checkout.value = minCheckout.toISOString().split('T')[0];
          }
        }
      });
    }
  });
  
  checkoutInputs.forEach(input => {
    if (input.type === 'date') {
      const checkin = input.closest('.row').querySelector('input[placeholder="Check-in"]');
      if (checkin && checkin.value) {
        const checkinDate = new Date(checkin.value);
        const minCheckout = new Date(checkinDate);
        minCheckout.setDate(checkinDate.getDate() + 1);
        input.min = minCheckout.toISOString().split('T')[0];
      } else {
        input.min = tomorrowStr;
      }
      input.value = input.min;
    }
  });
}

// Create Room Modal
function createRoomModal(roomType) {
  const room = roomData[roomType];
  if (!room) return;
  
  // Create thumbnail HTML
  const thumbnailsHTML = room.images.map((img, index) => `
    <div class="room-thumbnail ${index === 0 ? 'active' : ''}" data-index="${index}">
      <img src="${img}" alt="${room.title} - Image ${index + 1}" loading="lazy">
    </div>
  `).join('');
  
  // Create amenities HTML
  const amenitiesHTML = room.amenities.map(item => `
    <li><i class="fas fa-check"></i> ${item}</li>
  `).join('');
  
  // Create special features HTML
  const featuresHTML = room.specialFeatures.map(item => `
    <li><i class="fas fa-star"></i> ${item}</li>
  `).join('');
  
  // Create policies HTML
  const policiesHTML = room.policies.map(item => `
    <li><i class="fas fa-info-circle"></i> ${item}</li>
  `).join('');
  
  const modalHTML = `
    <div class="modal fade room-modal" id="roomDetailModal" tabindex="-1">
      <div class="modal-dialog modal-lg">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">${room.title}</h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
          </div>
          <div class="modal-body">
            <div class="room-gallery">
              <div class="room-main-image">
                <img src="${room.images[0]}" alt="${room.title}" id="roomMainImage" loading="lazy">
              </div>
              <div class="room-thumbnails">
                ${thumbnailsHTML}
              </div>
            </div>
            
            <div class="room-details">
              <div class="d-flex justify-content-between align-items-center mb-4">
                <h4>${room.title}</h4>
                <div class="room-price-large">${room.price}<small class="per-night"> / night</small></div>
              </div>
              
              <div class="room-features-detailed">
                <div class="feature-grid">
                  <div class="feature-item">
                    <i class="fas fa-users"></i>
                    <span><strong>Guests:</strong> ${room.guests}</span>
                  </div>
                  <div class="feature-item">
                    <i class="fas fa-bed"></i>
                    <span><strong>Bed Type:</strong> ${room.bed}</span>
                  </div>
                  <div class="feature-item">
                    <i class="fas fa-ruler-combined"></i>
                    <span><strong>Room Size:</strong> ${room.size}</span>
                  </div>
                  <div class="feature-item">
                    <i class="fas fa-home"></i>
                    <span><strong>View:</strong> ${room.title.includes('Ocean') ? 'Ocean View' : 'Garden View'}</span>
                  </div>
                </div>
              </div>
              
              <div class="room-description-detailed">
                <h5>Description</h5>
                <p>${room.description}</p>
              </div>
              
              <div class="room-amenities-detailed">
                <h5>Amenities</h5>
                <ul>
                  ${amenitiesHTML}
                </ul>
              </div>
              
              <div class="special-features">
                <h5>Special Features</h5>
                <ul>
                  ${featuresHTML}
                </ul>
              </div>
              
              <div class="booking-info">
                <h5>Booking Information</h5>
                <ul class="policy-list">
                  ${policiesHTML}
                </ul>
              </div>
            </div>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
            <a href="https://wa.me/9478xxxxxx?text=I'm interested in booking the ${encodeURIComponent(room.title)}" 
               class="btn btn-primary" target="_blank">
              <i class="fab fa-whatsapp"></i> Book Now on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  `;
  
  // Remove existing modal
  const existingModal = document.getElementById('roomDetailModal');
  if (existingModal) {
    existingModal.remove();
  }
  
  // Add modal to body
  document.body.insertAdjacentHTML('beforeend', modalHTML);
  
  // Show modal
  const modal = new bootstrap.Modal(document.getElementById('roomDetailModal'));
  modal.show();
  
  // Add thumbnail click handlers
  const thumbnails = document.querySelectorAll('.room-thumbnail');
  const mainImage = document.getElementById('roomMainImage');
  
  thumbnails.forEach(thumb => {
    thumb.addEventListener('click', function() {
      const index = this.getAttribute('data-index');
      
      // Update main image
      mainImage.src = room.images[index];
      
      // Update active thumbnail
      thumbnails.forEach(t => t.classList.remove('active'));
      this.classList.add('active');
    });
  });
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
  setupBookingDates();
  
  // Add WhatsApp message template to all booking buttons
  const whatsappButtons = document.querySelectorAll('a[href*="wa.me"]');
  whatsappButtons.forEach(button => {
    if (!button.href.includes('?text=')) {
      const message = encodeURIComponent("Hello! I'm interested in booking at Galle Light Villa. Can you provide more information?");
      button.href = `${button.href}?text=${message}`;
    }
  });
  
  // Add click handlers to view details buttons
  const detailButtons = document.querySelectorAll('.view-details-btn');
  detailButtons.forEach(button => {
    button.addEventListener('click', function() {
      const roomType = this.getAttribute('data-room');
      createRoomModal(roomType);
    });
  });
  
  // Check availability button
  const checkAvailabilityBtn = document.querySelector('.btn-warning.w-100');
  if (checkAvailabilityBtn) {
    checkAvailabilityBtn.addEventListener('click', function() {
      const checkin = document.querySelector('input[placeholder="Check-in"]');
      const checkout = document.querySelector('input[placeholder="Check-out"]');
      const guests = document.querySelector('.form-select');
      
      if (checkin && checkout && guests) {
        const message = `Check Availability Request:\nCheck-in: ${checkin.value}\nCheck-out: ${checkout.value}\nGuests: ${guests.value}`;
        const whatsappUrl = `https://wa.me/947xxxxxxx?text=${encodeURIComponent(message)}`;
        window.open(whatsappUrl, '_blank');
      }
    });
  }
  
  // Gallery image click handler
  const galleryImages = document.querySelectorAll('.gallery-img-container');
  galleryImages.forEach(container => {
    container.addEventListener('click', function() {
      const imgSrc = this.querySelector('img').src;
      const imgAlt = this.querySelector('img').alt;
      
      // Create gallery modal
      const galleryModalHTML = `
        <div class="modal fade" id="galleryModal" tabindex="-1">
          <div class="modal-dialog modal-lg">
            <div class="modal-content">
              <div class="modal-body p-0">
                <img src="${imgSrc}" alt="${imgAlt}" class="img-fluid w-100" loading="lazy">
              </div>
              <div class="modal-footer justify-content-center">
                <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
              </div>
            </div>
          </div>
        </div>
      `;
      
      // Remove existing gallery modal
      const existingGalleryModal = document.getElementById('galleryModal');
      if (existingGalleryModal) {
        existingGalleryModal.remove();
      }
      
      // Add modal to body
      document.body.insertAdjacentHTML('beforeend', galleryModalHTML);
      
      // Show modal
      const modal = new bootstrap.Modal(document.getElementById('galleryModal'));
      modal.show();
    });
  });
});

// Back to top button
const backToTopButton = document.createElement('button');
backToTopButton.innerHTML = '<i class="fas fa-chevron-up"></i>';
backToTopButton.className = 'btn btn-primary btn-floating';
backToTopButton.style.position = 'fixed';
backToTopButton.style.bottom = '20px';
backToTopButton.style.right = '20px';
backToTopButton.style.zIndex = '1000';
backToTopButton.style.display = 'none';
backToTopButton.style.borderRadius = '50%';
backToTopButton.style.width = '50px';
backToTopButton.style.height = '50px';
backToTopButton.style.padding = '0';
backToTopButton.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';

backToTopButton.addEventListener('click', function() {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
});

window.addEventListener('scroll', function() {
  if (window.scrollY > 300) {
    backToTopButton.style.display = 'block';
  } else {
    backToTopButton.style.display = 'none';
  }
});

document.body.appendChild(backToTopButton);

// Image preloading for better performance
function preloadImages() {
  const images = [];
  
  // Preload room images
  Object.values(roomData).forEach(room => {
    room.images.forEach(img => images.push(img));
  });
  
  // Preload gallery images
  const galleryImages = [
    "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  ];
  
  galleryImages.forEach(img => images.push(img));
  
  // Preload all images
  images.forEach(src => {
    const img = new Image();
    img.src = src;
  });
}

// Start preloading after page load
window.addEventListener('load', preloadImages);
