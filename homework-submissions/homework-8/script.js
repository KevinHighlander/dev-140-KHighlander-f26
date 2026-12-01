"use strict";

const form = document.getElementById("contact-form");
const fields = form.querySelectorAll("[required]");
const formStatus = document.getElementById("form-status");

function showError(field, message) {
    document.getElementById(field.id + "-error").textContent = message;
    if (message) {
        field.setAttribute("aria-invalid", "true");
    } else {
        field.removeAttribute("aria-invalid");
    }
}

// Stop the normal submission and check each required field.
form.addEventListener("submit", function (event) {
    event.preventDefault();
    formStatus.textContent = "";
    let firstInvalidField = null;

    fields.forEach(function (field) {
        let error = "";
        if (field.value.trim() === "") {
            error = "This field is required.";
        } else if (field.type === "email" && field.validity.typeMismatch) {
            error = "Please enter a valid email address.";
        }

        showError(field, error);
        if (error && firstInvalidField === null) {
            firstInvalidField = field;
        }
    });

    if (firstInvalidField !== null) {
        formStatus.textContent = "Please correct the highlighted fields.";
        firstInvalidField.focus();
        return;
    }

    formStatus.textContent = "Validation passed! Practice form completed.";
    form.reset();
});

// Remove a field's error as soon as the user starts correcting it.
fields.forEach(function (field) {
    field.addEventListener("input", function () {
        showError(field, "");
        formStatus.textContent = "";
    });
});

// Bonus: fetch public data and display it without reloading the page.
const fetchButton = document.getElementById("fetch-button");
const apiResult = document.getElementById("api-result");

fetchButton.addEventListener("click", function () {
    fetchButton.disabled = true;
    apiResult.textContent = "Loading...";

    fetch("https://jsonplaceholder.typicode.com/users/1")
        .then(function (response) {
            if (!response.ok) {
                throw new Error("API request failed.");
            }
            return response.json();
        })
        .then(function (data) {
            apiResult.textContent = "Sample user: " + data.name + " | Email: " + data.email;
        })
        .catch(function () {
            apiResult.textContent = "Unable to load API data. Please try again.";
        })
        .finally(function () {
            fetchButton.disabled = false;
        });
});
