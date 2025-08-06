function toggleMenu() {
      document.getElementById('menu').classList.toggle('active');
    }

let slideIndex = 0;
let slides = document.querySelectorAll(".slider img");
let dots = document.querySelectorAll(".dot");

function showSlide(index) {
  if (index >= slides.length) slideIndex = 0;
  if (index < 0) slideIndex = slides.length - 1;

  document.querySelector(".slider").style.transform = `translateX(-${slideIndex * 100}%)`;

  dots.forEach(dot => dot.classList.remove("active"));
  dots[slideIndex].classList.add("active");
}

function moveSlide(step) {
  slideIndex += step;
  showSlide(slideIndex);
}

function currentSlide(index) {
  slideIndex = index;
  showSlide(slideIndex);
}

// Auto-slide
setInterval(() => {
  moveSlide(1);
}, 5000); // every 5 seconds

// Initialize
showSlide(slideIndex);
let testimonialIndex = 0;

function rotateTestimonials() {
  const slider = document.getElementById("testimonialSlider");
  const cards = slider.querySelectorAll(".testimonial-card");

  testimonialIndex++;
  if (testimonialIndex >= cards.length) {
    testimonialIndex = 0;
  }

  const offset = -testimonialIndex * 100;
  slider.style.transform = `translateX(${offset}%)`;
}

setInterval(rotateTestimonials, 5000); // Change every 5 seconds
