const toggleBtn = document.getElementById("toggleBtn");
const navLinks = document.getElementById("navLinks");

toggleBtn.addEventListener("click", ()=> {
    navLinks.classList.toggle("show");
    toggleBtn.innerHTML = navLinks.classList.contains("show")
    ? '<i class="fa-solid fa-xmark"></i>'
    : '<i class="fa-solid fa-bars"></i>'
});



// Hero Image Slider
const images=[
 "images/k1.jpg",
 "images/k3.jpg",
 "images/k2.jpg"
];

let index=0;
const wide=document.querySelector('.wide img');
const thin=document.querySelectorAll('.thin img');

function render(){
 wide.src=images[index%3];
 thin[0].src=images[(index+1)%3];
 thin[1].src=images[(index+2)%3];
}
render();

next.onclick=()=>{ index++; render(); }
prev.onclick=()=>{ index--; render(); }

/* CLICK THIN → WIDE */
thin.forEach(img=>{
 img.onclick=()=>{
  [wide.src,img.src]=[img.src,wide.src];
 }
});

// Testimonial Slider
const testimonialTrack = document.getElementById('testimonialTrack');
const testimonialSlides = document.querySelectorAll('.testimonial-slide');
const testimonialPrev = document.getElementById('testimonialPrev');
const testimonialNext = document.getElementById('testimonialNext');
const testimonialDots = document.querySelectorAll('.testimonial-dot');

let currentSlide = 0;
const totalSlides = testimonialSlides.length;

function updateTestimonialSlider() {
  testimonialTrack.style.transform = `translateX(-${currentSlide * 100}%)`;
  
  testimonialDots.forEach((dot, index) => {
    dot.classList.toggle('active', index === currentSlide);
  });
}

testimonialPrev.addEventListener('click', () => {
  currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
  updateTestimonialSlider();
});

testimonialNext.addEventListener('click', () => {
  currentSlide = (currentSlide + 1) % totalSlides;
  updateTestimonialSlider();
});

testimonialDots.forEach((dot, index) => {
  dot.addEventListener('click', () => {
    currentSlide = index;
    updateTestimonialSlider();
  });
});

// Auto slide testimonials
let testimonialInterval = setInterval(() => {
  currentSlide = (currentSlide + 1) % totalSlides;
  updateTestimonialSlider();
}, 5000);

// Pause auto slide on hover
const testimonialSlider = document.querySelector('.testimonial-slider');
testimonialSlider.addEventListener('mouseenter', () => {
  clearInterval(testimonialInterval);
});

testimonialSlider.addEventListener('mouseleave', () => {
  testimonialInterval = setInterval(() => {
    currentSlide = (currentSlide + 1) % totalSlides;
    updateTestimonialSlider();
  }, 5000);
});

// Scroll Animations with Intersection Observer
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, observerOptions);

// Observe all elements with fade-in class
document.querySelectorAll('.fade-in').forEach(el => {
  observer.observe(el);
});

// Observe destination cards
document.querySelectorAll('.destination-card').forEach(el => {
  observer.observe(el);
});

// Observe feature cards
document.querySelectorAll('.feature-card').forEach(el => {
  observer.observe(el);
});

// Navbar scroll effect
let lastScroll = 0;
window.addEventListener('scroll', () => {
  const currentScroll = window.pageYOffset;
  const navbar = document.querySelector('.navbar');
  
  if (currentScroll <= 0) {
    navbar.style.transform = 'translateY(0)';
    return;
  }
  
  if (currentScroll > lastScroll && currentScroll > 100) {
    // Scrolling down
    navbar.style.transform = 'translateY(-100%)';
  } else {
    // Scrolling up
    navbar.style.transform = 'translateY(0)';
  }
  
  lastScroll = currentScroll;
});

// Button ripple effect
document.querySelectorAll('.cta-button').forEach(button => {
  button.addEventListener('click', function(e) {
    let x = e.clientX - e.target.getBoundingClientRect().left;
    let y = e.clientY - e.target.getBoundingClientRect().top;
    
    let ripples = document.createElement('span');
    ripples.style.left = x + 'px';
    ripples.style.top = y + 'px';
    this.appendChild(ripples);
    
    setTimeout(() => {
      ripples.remove();
    }, 1000);
  });
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    
    const targetId = this.getAttribute('href');
    if(targetId === '#') return;
    
    const targetElement = document.querySelector(targetId);
    if(targetElement) {
      window.scrollTo({
        top: targetElement.offsetTop - 100,
        behavior: 'smooth'
      });
      
      // Close mobile menu if open
      if(navLinks.classList.contains('show')) {
        navLinks.classList.remove('show');
        toggleBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';
      }
    }
  });
});