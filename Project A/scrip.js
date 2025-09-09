const toggle = document.getElementById("theme-toggle");
const body = document.body;

// Load saved theme on page load
if (localStorage.getItem("theme") === "dark") {
  body.classList.add("dark-mode");
  toggle.checked = true;
}

// Toggle dark/light mode on switch
toggle.addEventListener("change", () => {
  if (toggle.checked) {
    body.classList.add("dark-mode");
    localStorage.setItem("theme", "dark");
  } else {
    body.classList.remove("dark-mode");
    localStorage.setItem("theme", "light");
  }
});

// -------------------------
// Mobile Menu Toggle
// -------------------------
const menulist = document.getElementById("menulist");
const menuBtn = document.getElementById("menu-btn");

// Toggle menu open/close
menuBtn.addEventListener("click", () => {
  menulist.classList.toggle("active");
});

// Optional: close menu when a link is clicked
document.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", () => {
    menulist.classList.remove("active");
  });
});
