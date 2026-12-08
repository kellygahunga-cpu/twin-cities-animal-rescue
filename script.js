// Twin Cities Animal Rescue — Touchstone 4
// This project demonstrates browser-side interaction and validation.
// The interest form is not connected to a server, so no personal form
// information is transmitted or collected.

const interestMessages = {
  volunteer: "Thank you for your interest in volunteering! Volunteers help with animal care, events, and community outreach.",
  foster: "Thank you for considering fostering! Foster homes give animals a safe place to stay while they wait for adoption.",
  adoption: "Thank you for your interest in adoption! The rescue team can help you learn about the adoption process."
};

const availabilityOptions = ["weekdays", "weekends", "evenings", "flexible"];
const experienceOptions = ["none", "some", "lots"];

const form = document.getElementById("interest-form");

if (form) {
  const interestField = document.getElementById("interest");
  const availabilityField = document.getElementById("availability");
  const guidance = document.getElementById("interest-guidance");
  const status = document.getElementById("form-status");
  const storageKey = "tcarContactPreferences";

  function updateGuidance() {
    const message = interestMessages[interestField.value];
    guidance.textContent = message || "Choose an interest type to see how you can help.";
  }

  function savePreferences() {
    const preferences = {
      interest: interestField.value,
      availability: availabilityField.value
    };

    try {
      localStorage.setItem(storageKey, JSON.stringify(preferences));
    } catch (error) {
      status.textContent = "Your browser could not save these preferences. You can still use the form.";
    }
  }

  function loadPreferences() {
    try {
      const savedPreferences = localStorage.getItem(storageKey);
      if (!savedPreferences) return;

      const preferences = JSON.parse(savedPreferences);

      if (Object.prototype.hasOwnProperty.call(interestMessages, preferences.interest)) {
        interestField.value = preferences.interest;
      }

      if (availabilityOptions.includes(preferences.availability)) {
        availabilityField.value = preferences.availability;
      }

      updateGuidance();
    } catch (error) {
      // If saved data is missing or damaged, leave the form at its defaults.
      localStorage.removeItem(storageKey);
    }
  }

  function showError(fieldName, message) {
    const field = document.getElementById(fieldName);
    const error = document.getElementById(`${fieldName}-error`);
    error.textContent = message;
    field.setAttribute("aria-invalid", "true");
  }

  function clearFieldError(fieldName) {
    const field = document.getElementById(fieldName);
    const error = document.getElementById(`${fieldName}-error`);
    error.textContent = "";
    field.removeAttribute("aria-invalid");
  }

  function clearErrors() {
    ["name", "email", "interest", "availability", "experience", "message"]
      .forEach(clearFieldError);
  }

  function validateForm() {
    clearErrors();
    let isValid = true;

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    if (name.length < 2 || name.length > 80) {
      showError("name", "Enter your name using 2 to 80 characters.");
      isValid = false;
    }

    if (!emailPattern.test(email)) {
      showError("email", "Enter a valid email address, such as name@example.com.");
      isValid = false;
    }

    if (!Object.prototype.hasOwnProperty.call(interestMessages, interestField.value)) {
      showError("interest", "Please select how you would like to help.");
      isValid = false;
    }

    if (!availabilityOptions.includes(availabilityField.value)) {
      showError("availability", "Please select your availability.");
      isValid = false;
    }

    const experience = document.getElementById("experience").value;
    if (!experienceOptions.includes(experience)) {
      showError("experience", "Please select your experience with pets.");
      isValid = false;
    }

    if (message.length < 10 || message.length > 500) {
      showError("message", "Enter a message between 10 and 500 characters.");
      isValid = false;
    }

    if (!isValid) {
      const firstInvalidField = form.querySelector('[aria-invalid="true"]');
      if (firstInvalidField) firstInvalidField.focus();
    }

    return isValid;
  }

  interestField.addEventListener("change", () => {
    updateGuidance();
    savePreferences();
    clearFieldError("interest");
  });

  availabilityField.addEventListener("change", () => {
    savePreferences();
    clearFieldError("availability");
  });

  ["name", "email", "experience", "message"].forEach((fieldName) => {
    document.getElementById(fieldName).addEventListener("input", () => {
      clearFieldError(fieldName);
    });
    document.getElementById(fieldName).addEventListener("change", () => {
      clearFieldError(fieldName);
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!validateForm()) {
      status.textContent = "Please correct the highlighted fields. Your entries are still here.";
      return;
    }

    savePreferences();
    status.textContent = "Your entries passed the browser checks. This demonstration form is not connected to a submission service, so your information has not been sent.";
  });

  loadPreferences();
}
