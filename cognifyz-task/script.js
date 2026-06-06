// =========================
// Smooth Scroll Navigation
// =========================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

anchor.addEventListener("click", function(e){

e.preventDefault();

document.querySelector(
this.getAttribute("href")
).scrollIntoView({
behavior: "smooth"
});         

});

});

// =========================
// Scroll Reveal Animation
// =========================

const revealElements = document.querySelectorAll(
".section, .glass-card, .timeline-item"
);

function revealOnScroll(){

revealElements.forEach(element => {

const windowHeight = window.innerHeight;

const revealTop =
element.getBoundingClientRect().top;

const revealPoint = 100;

if(revealTop < windowHeight - revealPoint){

element.style.opacity = "1";
element.style.transform = "translateY(0)";

}

});

}

revealElements.forEach(element => {

element.style.opacity = "0";
element.style.transform = "translateY(50px)";
element.style.transition = "all .8s ease";

});

window.addEventListener("scroll", revealOnScroll);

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

if(pageYOffset >= sectionTop){
current = section.getAttribute("id");
}

});

navLinks.forEach(link => {

link.classList.remove("active");

if(link.getAttribute("href") === "#" + current){
link.classList.add("active");
}

});

});

// =========================
// Typing Effect
// =========================

const text =
"Turning ideas into code, one commit at a time.";

const heroText =
document.querySelector(".hero p");

if(heroText){

heroText.innerHTML = "";

let i = 0;

function typeWriter(){

if(i < text.length){

heroText.innerHTML += text.charAt(i);

i++;

setTimeout(typeWriter, 50);

}

}

typeWriter();

}

// =========================
// Animated Skill Bars
// =========================

const skillBars =
document.querySelectorAll(".bar div");

function animateBars(){

skillBars.forEach(bar => {

const width = bar.style.width;

bar.style.width = "0";

setTimeout(() => {

bar.style.width = width;

bar.style.transition =
"width 2s ease";

}, 300);

});

}

animateBars();

// =========================


// =========================
// Floating Profile Effect
// =========================

const profile =
document.querySelector(".profile-card");

if(profile){

let position = 0;

setInterval(() => {

position += 0.03;

profile.style.transform =
`translateY(${Math.sin(position) * 8}px)`;

}, 20);

}

// =========================
// Mouse Glow Effect
// =========================

document.addEventListener(
"mousemove",
(e) => {

const orb =
document.querySelector(".orb1");

if(orb){

orb.style.left =
e.clientX / 10 + "px";

orb.style.top =
e.clientY / 10 + "px";

}

}
);

// =========================
// Console Message
// =========================

console.log(
"%cWelcome to Anal Kumar Das Portfolio 🚀",
"color:#8b5cf6;font-size:18px;font-weight:bold;"
);
emailjs.init("M_vsAMQf3Z0X7_v_H");

document.getElementById("contact-form").addEventListener("submit", function(e){
  e.preventDefault();

  emailjs.sendForm(
    "service_6fdy0tz",
    "template_47hfmnj",
    this
  ).then(() => {
    alert("Message sent successfully 🚀");
    this.reset();
  }, (error) => {
    alert("Failed to send message");
    console.log(error);
  });
});
const texts = [
  "Software Developer",
  "Web Developer",
  "Problem Solver",
  "CSE Student"
];

let count = 0;
let index = 0;

function type() {
  let currentText = texts[count];
  let letter = currentText.slice(0, ++index);

  document.getElementById("typing").textContent = letter;

  if (letter.length === currentText.length) {
    count = (count + 1) % texts.length;
    index = 0;
    setTimeout(type, 1200);
  } else {
    setTimeout(type, 100);
  }
}

type();