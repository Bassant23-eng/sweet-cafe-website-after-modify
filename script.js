// ---------- SCROLL ANIMATION ----------
const elements = document.querySelectorAll(".fade-in");

window.addEventListener("scroll", () => {
    elements.forEach(el => {
        if (el.getBoundingClientRect().top < window.innerHeight - 50) {
            el.classList.add("show");
        }
    });
});

// ---------- FORM VALIDATION ----------
function validateForm() {
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let msg = document.getElementById("message").value.trim();

    if (name === "" || email === "" || msg === "") {
        alert("Please fill in all fields.");
        return false;
    }
    if (!email.includes("@")) {
        alert("Enter a valid email.");
        return false;
    }

    alert("Message sent successfully!");
    return true;
}

// ---------- TOGGLE MENU (extra js) ----------
function toggleMenu() {
    document.getElementById("menu-section").classList.toggle("d-none");
}
