/* ----------------------------------------
   VIRTUAL BIOLOGY LAB - SCRIPT.JS
   Author: Ansh Kumar & Team
   Adds interactivity and animations
---------------------------------------- */

// ===== Smooth Scroll for Navigation =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      window.scrollTo({
        top: target.offsetTop - 60,
        behavior: "smooth",
      });
    }
  });
});

// ===== Scroll Fade Animation =====
const scrollElements = document.querySelectorAll(
  ".feature, .experiment-card, .note-card, .about-text, .about-image, .contact-form, .contact-info"
);

const elementInView = (el, offset = 100) => {
  const elementTop = el.getBoundingClientRect().top;
  return elementTop <= (window.innerHeight - offset);
};

const displayScrollElement = (element) => {
  element.classList.add("scrolled");
};

const hideScrollElement = (element) => {
  element.classList.remove("scrolled");
};

const handleScrollAnimation = () => {
  scrollElements.forEach((el) => {
    if (elementInView(el, 150)) {
      displayScrollElement(el);
    } else {
      hideScrollElement(el);
    }
  });
};

window.addEventListener("scroll", () => {
  handleScrollAnimation();
});

// ===== Glowing Navbar on Scroll =====
window.addEventListener("scroll", () => {
  const header = document.querySelector("header");
  if (window.scrollY > 50) {
    header.style.boxShadow = "0 0 20px rgba(0, 255, 200, 0.3)";
  } else {
    header.style.boxShadow = "0 2px 20px rgba(0, 255, 200, 0.15)";
  }
});

// ===== Hero Text Glow Animation =====
const heroText = document.querySelector(".hero-content h1 span");
if (heroText) {
  setInterval(() => {
    heroText.style.textShadow = `0 0 ${Math.floor(Math.random() * 20) + 5}px #00ffc8`;
  }, 500);
}

// ===== Contact Form Alert (Demo) =====
const contactForm = document.querySelector(".contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Thank you for reaching out! We'll get back to you soon.");
    contactForm.reset();
  });
}

// ===== Fade Animation Styles =====
const style = document.createElement("style");
style.innerHTML = `
.scrolled {
  opacity: 1 !important;
  transform: translateY(0) !important;
}
.feature, .experiment-card, .note-card, .about-text, .about-image, .contact-form, .contact-info {
  opacity: 0;
  transform: translateY(40px);
  transition: all 0.8s ease-out;
}
`;
document.head.appendChild(style);
