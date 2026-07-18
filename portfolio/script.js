// =========================
// Smooth Scroll Navigation
// =========================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();

    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth"
      });
    }
  });
});


// =========================
// Scroll Reveal Animation (Optimized)
// =========================
const revealElements = document.querySelectorAll(
  ".section, .glass-card, .timeline-item"
);

revealElements.forEach(element => {
  element.style.opacity = "0";
  element.style.transform = "translateY(40px)";
  element.style.transition = "all 0.8s ease";
});

function revealOnScroll() {
  const windowHeight = window.innerHeight;

  revealElements.forEach(element => {
    const revealTop = element.getBoundingClientRect().top;

    if (revealTop < windowHeight - 100) {
      element.style.opacity = "1";
      element.style.transform = "translateY(0)";
    }
  });
}

window.addEventListener("scroll", () => {
  requestAnimationFrame(revealOnScroll);
});

revealOnScroll();


// =========================
// Active Navbar Link
// =========================
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 150;

    if (pageYOffset >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach(link => {
    link.classList.remove("active");

    if (link.getAttribute("href") === "#" + current) {
      link.classList.add("active");
    }
  });
});


// =========================
// Typing Effect (FIXED - SINGLE SYSTEM)
// =========================
const texts = [
  "Software Developer",
  "Web Developer",
  "Problem Solver",
  "CSE Student"
];

let count = 0;
let index = 0;

function type() {
  const typingElement = document.getElementById("typing");
  if (!typingElement) return;

  let currentText = texts[count];
  let letter = currentText.slice(0, ++index);

  typingElement.textContent = letter;

  if (letter.length === currentText.length) {
    count = (count + 1) % texts.length;
    index = 0;
    setTimeout(type, 1200);
  } else {
    setTimeout(type, 100);
  }
}

type();


// =========================
// Animated Skill Bars (FIXED)
// =========================
const skillBars = document.querySelectorAll(".bar div");

function animateBars() {
  skillBars.forEach(bar => {
    const width = bar.getAttribute("style");

    bar.style.width = "0";

    setTimeout(() => {
      bar.style.transition = "width 2s ease";
      bar.style.width = width ? width.split(":")[1] : "80%";
    }, 300);
  });
}

animateBars();


// =========================
// Floating Profile Effect (SAFE)
// =========================
const profile = document.querySelector(".profile-card");

if (profile) {
  let position = 0;

  setInterval(() => {
    position += 0.03;
    profile.style.transform =
      `translateY(${Math.sin(position) * 8}px)`;
  }, 20);
}


// =========================
// Mouse Glow Effect (FIXED for all orbs)
// =========================
document.addEventListener("mousemove", (e) => {
  document.querySelectorAll(".gradient-orb").forEach(orb => {
    orb.style.left = e.clientX / 10 + "px";
    orb.style.top = e.clientY / 10 + "px";
  });
});


// =========================
// EmailJS Contact Form (SAFE + FIXED)
// =========================
if (typeof emailjs !== "undefined") {
  emailjs.init("M_vsAMQf3Z0X7_v_H");

  const form = document.getElementById("contact-form");

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      emailjs.sendForm(
        "service_6fdy0tz",
        "template_47hfmnj",
        this
      ).then(() => {
        alert("Message sent successfully 🚀");
        this.reset();
      }).catch((error) => {
        alert("Failed to send message");
        console.log(error);
      });
    });
  }
}


// =========================
// Console Message
// =========================
console.log(
  "%cWelcome to Anal Kumar Das Portfolio 🚀",
  "color:#8b5cf6;font-size:18px;font-weight:bold;"
);