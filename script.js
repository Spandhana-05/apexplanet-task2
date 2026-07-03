// ----------------------------
// Contact Form Validation
// ----------------------------

const form = document.getElementById("contactForm");

const name = document.getElementById("name");
const email = document.getElementById("email");
const phone = document.getElementById("phone");
const subject = document.getElementById("subject");
const message = document.getElementById("message");

form.addEventListener("submit", function (e) {

    e.preventDefault();

    clearErrors();

    let isValid = true;

    // Name Validation
    if (name.value.trim() === "") {
        showError(name, "Name is required");
        isValid = false;
    }

    // Email Validation
    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

    if (email.value.trim() === "") {
        showError(email, "Email is required");
        isValid = false;
    }
    else if (!emailPattern.test(email.value)) {
        showError(email, "Enter a valid email");
        isValid = false;
    }

    // Phone Validation
    const phonePattern = /^[0-9]{10}$/;

    if (phone.value.trim() === "") {
        showError(phone, "Phone number is required");
        isValid = false;
    }
    else if (!phonePattern.test(phone.value)) {
        showError(phone, "Enter a valid 10-digit phone number");
        isValid = false;
    }

    // Subject Validation
    if (subject.value.trim() === "") {
        showError(subject, "Subject is required");
        isValid = false;
    }

    // Message Validation
    if (message.value.trim() === "") {
        showError(message, "Message is required");
        isValid = false;
    }

    if (isValid) {
        alert("Form submitted successfully!");
        form.reset();
    }

});


// ----------------------------
// Show Error
// ----------------------------

function showError(input, message) {

    const inputGroup = input.parentElement;

    const error = inputGroup.querySelector(".error");

    error.innerText = message;

}


// ----------------------------
// Clear Errors
// ----------------------------

function clearErrors() {

    const errors = document.querySelectorAll(".error");

    errors.forEach(function(error){

        error.innerText = "";

    });

}


// ----------------------------
// Dynamic To-Do List
// ----------------------------

const addTaskBtn = document.getElementById("addTaskBtn");

const taskInput = document.getElementById("taskInput");

const taskList = document.getElementById("taskList");


addTaskBtn.addEventListener("click", function () {

    const task = taskInput.value.trim();

    if (task === "") {

        alert("Please enter a task.");

        return;

    }

    const li = document.createElement("li");

    li.innerHTML = `
        ${task}
        <button class="delete-btn">Delete</button>
    `;

    taskList.appendChild(li);

    taskInput.value = "";

    // Delete Task
    li.querySelector(".delete-btn").addEventListener("click", function () {

        li.remove();

    });

});