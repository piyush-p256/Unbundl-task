// Accordion functionality
function toggleAccordion(header) {
  const item = header.parentElement;
  const isActive = item.classList.contains('active');
  
  // Close all accordion items
  const allItems = document.querySelectorAll('.accordion-item');
  allItems.forEach(accordionItem => {
    accordionItem.classList.remove('active');
  });
  
  // Open clicked item if it wasn't already active
  if (!isActive) {
    item.classList.add('active');
  }
}

// Carousel functionality
let currentSlide = 0;
const cardsToShow = 4; // Number of cards visible at once
const cardWidth = 224 + 24; // Card width + gap

function moveCarousel(direction) {
  const track = document.getElementById('testimonialsTrack');
  const cards = track.querySelectorAll('.testimonial-card');
  const maxSlide = cards.length - cardsToShow;
  
  currentSlide += direction;
  
  // Loop back to start/end
  if (currentSlide < 0) {
    currentSlide = maxSlide;
  } else if (currentSlide > maxSlide) {
    currentSlide = 0;
  }
  
  const offset = -currentSlide * cardWidth;
  track.style.transform = `translateX(${offset}px)`;
}

// Auto-play carousel (optional)
let carouselInterval = setInterval(() => {
  moveCarousel(1);
}, 5000);

// Pause auto-play on hover
const carouselContainer = document.querySelector('.carousel-container');
if (carouselContainer) {
  carouselContainer.addEventListener('mouseenter', () => {
    clearInterval(carouselInterval);
  });
  
  carouselContainer.addEventListener('mouseleave', () => {
    carouselInterval = setInterval(() => {
      moveCarousel(1);
    }, 5000);
  });
}

// Hero Slider Auto-play
let heroSlideIndex = 0;
const heroSlides = document.querySelectorAll('.hero-slide:not([style*="display: none"])');

function showHeroSlide(index) {
  heroSlides.forEach(slide => slide.classList.remove('active'));
  if (heroSlides[index]) {
    heroSlides[index].classList.add('active');
  }
}

function nextHeroSlide() {
  heroSlideIndex = (heroSlideIndex + 1) % heroSlides.length;
  showHeroSlide(heroSlideIndex);
}

// Auto-advance hero slider every 5 seconds (only if more than 1 visible slide)
if (heroSlides.length > 1) {
  setInterval(nextHeroSlide, 5000);
}

// Form validation enhancement
document.querySelectorAll('form').forEach(form => {
  form.addEventListener('submit', function(e) {
    const inputs = form.querySelectorAll('input[required]');
    let isValid = true;
    
    inputs.forEach(input => {
      if (!input.value.trim()) {
        isValid = false;
        input.style.borderColor = '#f44336';
      } else {
        input.style.borderColor = '#d0d0d0';
      }
    });
    
    if (!isValid) {
      e.preventDefault();
      alert('Please fill in all required fields.');
    }
  });
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// Initialize - make first accordion item open by default (optional)
// document.addEventListener('DOMContentLoaded', function() {
//   const firstAccordion = document.querySelector('.accordion-item');
//   if (firstAccordion) {
//     firstAccordion.classList.add('active');
//   }
// });

// Add visual feedback for button clicks
document.querySelectorAll('.btn').forEach(button => {
  button.addEventListener('click', function() {
    this.style.transform = 'scale(0.95)';
    setTimeout(() => {
      this.style.transform = '';
    }, 100);
  });
});

// FAQ functionality
function toggleFAQ(item) {
  item.classList.toggle('active');
}

// Mobile menu handling
function handleMobileResize() {
  const width = window.innerWidth;
  const bottomNav = document.querySelector('.bottom-nav');
  
  if (width <= 768) {
    // Mobile view - ensure bottom nav is visible
    if (bottomNav) {
      bottomNav.style.display = 'block';
    }
  } else {
    // Desktop view - hide bottom nav
    if (bottomNav) {
      bottomNav.style.display = 'none';
    }
  }
}

// Call on load and resize
window.addEventListener('load', handleMobileResize);
window.addEventListener('resize', handleMobileResize);

// Touch swipe for carousel on mobile
let touchStartX = 0;
let touchEndX = 0;

const carouselWrapper = document.querySelector('.carousel-wrapper');
if (carouselWrapper) {
  carouselWrapper.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
  });

  carouselWrapper.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
  });
}

function handleSwipe() {
  if (touchEndX < touchStartX - 50) {
    // Swipe left
    moveCarousel(1);
  }
  if (touchEndX > touchStartX + 50) {
    // Swipe right
    moveCarousel(-1);
  }
}

// Smooth scroll enhancement for mobile
if (window.innerWidth <= 768) {
  // Adjust carousel cards for mobile
  const testimonialsTrack = document.getElementById('testimonialsTrack');
  if (testimonialsTrack) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.testimonial-card').forEach(card => {
      observer.observe(card);
    });
  }
}

console.log('Clove Dental website initialized successfully!');
