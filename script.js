const signupForm = document.querySelector(".signup-form");
const emailInput = document.querySelector("#email");
const emailField = document.querySelector(".email-field");
const errorMessage = document.querySelector("#email-error");
const successMessage = document.querySelector("#signup-success");

function clearError() {
    emailField.classList.remove("has-error");
    emailInput.removeAttribute("aria-invalid");
    errorMessage.hidden = true;
    errorMessage.textContent = "";
}

function showError(message) {
    emailField.classList.add("has-error");
    emailInput.setAttribute("aria-invalid", "true");
    errorMessage.textContent = message;
    errorMessage.hidden = false;
    successMessage.hidden = true;
}

signupForm.addEventListener("submit", (event) => {
    event.preventDefault();
    emailInput.value = emailInput.value.trim();

    if (!emailInput.value) {
        showError("Please provide an email");
        emailInput.focus();
        return;
    }

    if (!emailInput.validity.valid) {
        showError("Please provide a valid email");
        emailInput.focus();
        return;
    }

    clearError();
    successMessage.hidden = false;
});

emailInput.addEventListener("input", () => {
    successMessage.hidden = true;

    if (emailInput.value.trim() && emailInput.validity.valid) {
        clearError();
    }
});