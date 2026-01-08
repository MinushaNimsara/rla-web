// NAVBAR TOGGLE (MOBILE)
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    navToggle.classList.toggle("open");
    navLinks.classList.toggle("open");
  });

  // Close menu on link click (mobile UX)
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navToggle.classList.remove("open");
      navLinks.classList.remove("open");
    });
  });
}

// ACTIVE LINK ON SCROLL (basic)
const sections = document.querySelectorAll("section[id]");
const navAnchors = document.querySelectorAll(".nav-links a");

function setActiveLinkOnScroll() {
  const scrollPos = window.scrollY || window.pageYOffset;

  sections.forEach((section) => {
    const rect = section.getBoundingClientRect();
    const top = rect.top + window.scrollY - 120;
    const bottom = top + section.offsetHeight;
    const id = section.getAttribute("id");

    if (scrollPos >= top && scrollPos < bottom) {
      navAnchors.forEach((a) => a.classList.remove("active"));
      const current = document.querySelector(`.nav-links a[href="#${id}"]`);
      if (current) current.classList.add("active");
    }
  });
}

window.addEventListener("scroll", setActiveLinkOnScroll);
window.addEventListener("load", setActiveLinkOnScroll);

// AOS INIT (scroll animations)
if (window.AOS) {
  AOS.init({
    duration: 700,
    easing: "ease-out-quart",
    once: false,
    mirror: true,
    offset: 80
  });
}


// HERO BACKGROUND SLIDESHOW
const heroOverlay = document.querySelector(".hero-overlay");

if (heroOverlay) {
  const heroBackgrounds = [
    "images/hero-bg3.jpg", // e.g. soft dark fabric texture
    "images/hero-bg1.jpg", // e.g. babywear rail blur
    "images/hero-bg2.jpg",
    "images/hero-bg4.jpg",
    "images/hero-bg5.jpg",  // e.g. cutting table blur
  ];

  let currentBgIndex = 0;

  function setHeroBg(index) {
    heroOverlay.style.backgroundImage = `url("${heroBackgrounds[index]}")`;
  }

  // initial
  setHeroBg(currentBgIndex);

  // change every 7 seconds
  setInterval(() => {
    currentBgIndex = (currentBgIndex + 1) % heroBackgrounds.length;
    setHeroBg(currentBgIndex);
  }, 7000);
}



// CONTACT FORM (fake submit visual feedback)
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

if (contactForm && formStatus) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    formStatus.style.color = "#ff9770";
    formStatus.textContent = "Sending...";
    setTimeout(() => {
      formStatus.style.color = "#58d68d";
      formStatus.textContent = "Inquiry sent successfully. Our team will get back to you.";
      contactForm.reset();
    }, 1200);
  });
}

// SMALL PARALLAX EFFECT FOR HERO ON SCROLL
const hero = document.getElementById("hero");
window.addEventListener("scroll", () => {
  if (!hero) return;
  const scrolled = window.pageYOffset;
  const intensity = Math.min(scrolled / 300, 1);
  hero.style.transform = `translateY(${intensity * 10}px)`;
});
