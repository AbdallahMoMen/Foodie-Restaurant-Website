// Select Dark Mode Switch
const modeSwitch = document.querySelector(".slider");

// Toggle Dark Mode
modeSwitch.addEventListener("click", () => {
  document.body.classList.toggle("dark");
});

// Testimonial Swiper
const swiper = new Swiper(".swiper", {
  loop: true,
  autoplay: true,
  delay: 2000,
  spaceBetween: 20,

  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
});

// Setting ScrollReveal Component

ScrollReveal({
  duration: 1500,
  delay: 300,
  origin: "top",
  distance: "60px",
});

// Revealing Home Section

ScrollReveal().reveal(".home-content", { distance: "10px" });
ScrollReveal().reveal(".home-image img", { distance: "10px" });
ScrollReveal().reveal(".slides", {
  interval: 300,
  distance: "5px",
});
ScrollReveal().reveal(".slides img", {
  interval: 300,
  distance: "5px",
});

// Revealing Section Headers Section

ScrollReveal().reveal(".section-header *", {
  interval: 300,
});

// Revealing Services Section

ScrollReveal().reveal(".plate-card", {
  interval: 300,
});

// Revealing Details Section

ScrollReveal().reveal("#details", {
  delay: 300,
});

// Revealing Availability Section

ScrollReveal().reveal("#availability .container *", {
  delay: 300,
  interval: 200,
  origin: "bottom",
});

// Revealing Testimonial Section

ScrollReveal().reveal("#testimonial .swiper-slide:first-child ", {
  delay: 300,
  origin: "right",
});

ScrollReveal().reveal(".swiper-pagination ", {
  delay: 300,
  origin: "bottom",
});
