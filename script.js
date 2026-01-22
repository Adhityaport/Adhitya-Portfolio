
// Typing Effect
const text = ["Web Developer 💻", "UI Designer 🎨", "Frontend developer⚡", "Data Analytics "];
let index = 0;
let charIndex = 0;
let typingText = document.getElementById("typingText");

function typeEffect() {
  if (charIndex < text[index].length) {
    typingText.innerHTML += text[index].charAt(charIndex);
    charIndex++;
    setTimeout(typeEffect, 80);
  } else {
    setTimeout(eraseEffect, 1200);
  }
}

function eraseEffect() {
  if (charIndex > 0) {
    typingText.innerHTML = text[index].substring(0, charIndex - 1);
    charIndex--;
    setTimeout(eraseEffect, 50);
  } else {
    index = (index + 1) % text.length;
    setTimeout(typeEffect, 300);
  }
}
typeEffect();

window.addEventListener("scroll", () => {
  document.querySelectorAll(".reveal").forEach((el) => {
    let windowHeight = window.innerHeight;
    let revealTop = el.getBoundingClientRect().top;
    if (revealTop < windowHeight - 120) {
      el.classList.add("active");
    }
  });
});

// Mobile Menu
const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");

menuBtn.addEventListener("click", () => {
  mobileMenu.classList.toggle("active");
});
mobileMenu.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => mobileMenu.classList.remove("active"));
});
  card.addEventListener("mouseleave", () => {
    card.style.transform = "rotateX(0deg) rotateY(0deg) scale(1)";
  });
// Contact Form
document.getElementById("contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Message Sent Successfully ✅");
});
