// Automatic Slideshow Logic
let slideIndex = 0;

function showSlides() {
  let slides = document.getElementsByClassName("slide");
  if (slides.length === 0) return;

  for (let i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }

  slideIndex++;
  if (slideIndex > slides.length) {
    slideIndex = 1;
  }

  slides[slideIndex - 1].style.display = "block";
  setTimeout(showSlides, 3000);
}

showSlides();

// Volunteer Progress Bar & Reset Logic
let progress = 0;
const joinBtn = document.getElementById("join");
const resetBtn = document.getElementById("resetBtn");
const barEl = document.getElementById("bar");
const statusMsg = document.getElementById("statusMsg");

function updateProgressUI() {
  barEl.style.width = progress + "%";
  barEl.textContent = progress + "%";

  if (progress >= 100) {
    progress = 100;
    barEl.style.width = "100%";
    barEl.textContent = "100%";
    statusMsg.textContent = "Registration full!";
    joinBtn.disabled = true;
  } else {
    statusMsg.textContent = "";
    joinBtn.disabled = false;
  }
}

joinBtn.addEventListener("click", function () {
  if (progress < 100) {
    progress += 10;
    updateProgressUI();
  }
});

resetBtn.addEventListener("click", function () {
  progress = 0;
  updateProgressUI();
});

// Independent Collapsible FAQ Logic
const collapsibles = document.querySelectorAll(".collapsible");

collapsibles.forEach(function (btn) {
  btn.addEventListener("click", function () {
    const panel = this.nextElementSibling;
    if (panel.style.display === "block") {
      panel.style.display = "none";
    } else {
      panel.style.display = "block";
    }
  });
});