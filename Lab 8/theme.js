// Update footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Close mobile menu when a link is clicked
const collapseEl = document.getElementById("navMenu");
document.querySelectorAll("#navMenu .nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    const menu = bootstrap.Collapse.getInstance(collapseEl);
    if (menu) menu.hide();
  });
});

// Form validation & alert
const form = document.getElementById("bookingForm");
const alertBox = document.getElementById("successBox");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  form.classList.add("was-validated");

  if (form.checkValidity()) {
    alertBox.classList.remove("d-none");
  } else {
    alertBox.classList.add("d-none");
  }
});