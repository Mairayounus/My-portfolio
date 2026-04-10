// 🌙 DARK MODE TOGGLE
const toggle = document.getElementById("toggle");
if (toggle) {
    toggle.addEventListener("click", () => {
        document.body.classList.toggle("dark-mode");
        toggle.innerHTML = document.body.classList.contains("dark-mode") ? 
            '<i class="fas fa-sun"></i>' : 
            '<i class="fas fa-moon"></i>';
    });
}

// 📄 OPEN RESUME
function openResume() {
    window.open("resume.pdf", "_blank"); // keep pdf version
}

// 📩 FORM SUBMIT
function submitForm(e) {
    e.preventDefault();
    alert("Message Sent Successfully!");
}

// ✨ SCROLL REVEAL
const revealElements = document.querySelectorAll(".reveal");
function revealOnScroll() {
    revealElements.forEach(el => {
        if (el.getBoundingClientRect().top < window.innerHeight * 0.85) {
            el.classList.add("active");
        }
    });
}
window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);

// 🔝 SCROLL TO TOP
const scrollBtn = document.getElementById("scrollUpBtn");
if (scrollBtn) {
    window.addEventListener("scroll", () => {
        scrollBtn.style.display = (window.scrollY > 300) ? "block" : "none";
    });
    scrollBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}

// SKILLS BAR ANIMATION
window.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll('.skill-progress').forEach(bar => {
        const progress = bar.getAttribute('data-progress');
        setTimeout(() => bar.style.width = progress, 200);
    });
});

// Optional Footer Link Animation
document.querySelectorAll('.footer-links li a').forEach(link => {
    link.addEventListener('mouseenter', () => link.style.setProperty('--line-width', '100%'));
    link.addEventListener('mouseleave', () => link.style.setProperty('--line-width', '0%'));
});
