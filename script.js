// SOLEVA website interactions
const themeButton = document.querySelector(".theme-toggle");
const savedTheme = localStorage.getItem("soleva-theme");
if (savedTheme === "dark") document.body.classList.add("dark");
function updateThemeButton() {
  if (themeButton) themeButton.textContent = document.body.classList.contains("dark") ? "☀ Light" : "☾ Dark";
}
updateThemeButton();
if (themeButton) {
  themeButton.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    localStorage.setItem("soleva-theme", document.body.classList.contains("dark") ? "dark" : "light");
    updateThemeButton();
  });
}

// Mobile navigation
const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
if (menuToggle && nav) menuToggle.addEventListener("click", () => nav.classList.toggle("open"));

// Gallery lightbox
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
document.querySelectorAll(".gallery-img").forEach(img => {
  img.addEventListener("click", () => {
    if (!lightbox || !lightboxImage) return;
    lightboxImage.src = img.src;
    lightboxImage.alt = img.alt;
    lightbox.classList.add("show");
  });
});
const closeLightbox = document.getElementById("closeLightbox");
if (closeLightbox && lightbox) closeLightbox.addEventListener("click", () => lightbox.classList.remove("show"));
if (lightbox) lightbox.addEventListener("click", e => { if (e.target === lightbox) lightbox.classList.remove("show"); });

// Back to top button
const topButton = document.getElementById("topBtn");
window.addEventListener("scroll", () => {
  if (topButton) topButton.classList.toggle("show", window.scrollY > 350);
});
if (topButton) topButton.addEventListener("click", () => window.scrollTo({top: 0, behavior: "smooth"}));

// Front-end demo form: no real message is sent to a server.
const contactForm = document.getElementById("contactForm");
if (contactForm) contactForm.addEventListener("submit", event => {
  event.preventDefault();
  if (!contactForm.checkValidity()) {
    contactForm.reportValidity();
    return;
  }
  document.getElementById("formMessage").textContent = "Thank you! Your enquiry has been recorded for this demo.";
  contactForm.reset();
});
