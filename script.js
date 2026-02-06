// DARK MODE
const toggle = document.getElementById("darkModeToggle");
toggle.addEventListener("change", () => {
    document.body.classList.toggle("dark-mode");
});

// FLOATING PROFILE SCROLL EFFECT
const profile = document.querySelector(".floating-profile");
window.addEventListener("scroll", () => {
    const offset = window.scrollY;
    profile.style.transform = `translateY(${offset * 0.2}px) scale(1.05)`;
});

// SKILLS ANIMATION
const skillSpans = document.querySelectorAll(".bar span");
window.addEventListener("scroll", () => {
    skillSpans.forEach(span => {
        const top = span.getBoundingClientRect().top;
        const winHeight = window.innerHeight;
        if(top < winHeight - 50) {
            let width = span.dataset.width;
            let count = 0;
            const interval = setInterval(() => {
                if(count >= width) clearInterval(interval);
                span.style.width = count + "%";
                span.textContent = count + "%";
                count++;
            }, 15);
        }
    });
});

// PROJECT POPUPS
const cards = document.querySelectorAll(".project-card");
cards.forEach(card => {
    card.addEventListener("click", () => {
        alert(`${card.querySelector("h4").textContent}\n${card.querySelector("p").textContent}`);
    });
});

// CONTACT FORM ALERT
document.querySelector(".contact-form").addEventListener("submit", e => {
    e.preventDefault();
    alert("Thank you for your message! (No backend configured)");
});

// BACK TO TOP
const backBtn = document.getElementById("backToTop");
window.addEventListener("scroll", () => {
    if(window.scrollY > 300) backBtn.style.display = "block";
    else backBtn.style.display = "none";
});
backBtn.addEventListener("click", () => {
    window.scrollTo({top:0, behavior:"smooth"});
});
