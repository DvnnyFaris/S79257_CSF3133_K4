// Coach Contact Button Interaction
const contactCoachBtn = document.getElementById("contactCoachBtn");
const contactInfo = document.getElementById("contactInfo");

contactCoachBtn.addEventListener("click", function () {
  contactInfo.textContent = "Email: coach.danish@kampusfit.edu.my | Gym Hours: Mon–Fri, 5 PM – 8 PM";
});

// Form Completion Progress Bar
const trackedFields = document.querySelectorAll(".tracked-field");
const formProgressBar = document.getElementById("formProgressBar");
const formProgressStatus = document.getElementById("formProgressStatus");
const joinForm = document.getElementById("joinForm");
const submitFeedback = document.getElementById("submitFeedback");

function updateFormProgress() {
  let filledCount = 0;
  
  trackedFields.forEach(function (field) {
    if (field.value.trim() !== "") {
      filledCount++;
    }
  });

  // 4 fields total, each filled field adds 25%
  let percentage = filledCount * 25;
  formProgressBar.style.width = percentage + "%";
  formProgressBar.textContent = percentage + "%";

  if (percentage === 100) {
    formProgressStatus.textContent = "Ready to submit!";
    formProgressStatus.style.color = "#15803d";
  } else {
    formProgressStatus.textContent = percentage + "% completed";
    formProgressStatus.style.color = "#1f2937";
  }
}

trackedFields.forEach(function (field) {
  field.addEventListener("input", updateFormProgress);
  field.addEventListener("change", updateFormProgress);
});

// Form submission confirmation
joinForm.addEventListener("submit", function (event) {
  event.preventDefault();
  updateFormProgress();
  const nameVal = document.getElementById("memberName").value.trim();
  submitFeedback.textContent = "Thanks, " + nameVal + "! Your KampusFit membership request has been recorded.";
});