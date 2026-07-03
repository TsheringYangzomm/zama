const waitlistForm = document.querySelector(".waitlist-form");
const waitlistStatus = document.querySelector("#waitlist-status");

if (waitlistForm && waitlistStatus) {
  waitlistForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const emailInput = waitlistForm.querySelector("input[type='email']");
    const email = emailInput?.value.trim();

    if (!email) {
      waitlistStatus.textContent = "Enter an email to reserve your place.";
      emailInput?.focus();
      return;
    }

    waitlistStatus.textContent = "You are on the Zama early-access ledger.";
    waitlistForm.reset();
  });
}
