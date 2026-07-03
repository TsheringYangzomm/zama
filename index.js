const waitlistForm = document.querySelector(".waitlist-form");

if (waitlistForm) {
  const emailInput = waitlistForm.querySelector("#email");
  const button = waitlistForm.querySelector("button");
  const status = waitlistForm.querySelector(".form-status");

  waitlistForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!emailInput.checkValidity()) {
      emailInput.reportValidity();
      return;
    }

    status.textContent = "You're on the sketch list. We'll send the first harvest note soon.";
    button.textContent = "Joined";
    waitlistForm.classList.add("is-submitted");
  });
}
