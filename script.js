// script.js


// Custom Form Validation

document.getElementById("loginForm").addEventListener("submit", function(event) {
  event.preventDefault(); // Stop form submission for validation
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();
  const message = document.getElementById("formMessage");

  if (username === "" || password === "") {
    message.textContent = "❌ All fields are required.";
    message.style.color = "red";
  } else if (password.length < 6) {
    message.textContent = "❌ Password must be at least 6 characters long.";
    message.style.color = "red";
  } else {
    message.textContent = "✅ Login successful!";
    message.style.color = "green";
  }
});


// Toggle Password Visibility

document.getElementById("togglePassword").addEventListener("click", function() {
  const passwordField = document.getElementById("password");
  if (passwordField.type === "password") {
    passwordField.type = "text"; // Show password
  } else {
    passwordField.type = "password"; // Hide password
  }
});


// Interactive Feature: Change Box Color

document.getElementById("colorBtn").addEventListener("click", function() {
  const box = document.getElementById("colorBox");
  const colors = ["lightblue", "lightgreen", "lightpink", "lightyellow", "lavender"];
  const randomColor = colors[Math.floor(Math.random() * colors.length)];
  box.style.backgroundColor = randomColor;
});
