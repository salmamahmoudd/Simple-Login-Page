var loginForm = document.getElementById("loginForm");
var emailInput = document.getElementById("email");
var passwordInput = document.getElementById("password");
var togglePassword = document.getElementById("togglePassword");

var emailError = document.getElementById("emailError");
var passwordError = document.getElementById("passwordError");
var successMessage = document.getElementById("successMessage");

var welcomePopup = document.getElementById("welcomePopup");
var closePopup = document.getElementById("closePopup");

// Show welcome popup on page load
window.addEventListener("load", function(){
  welcomePopup.classList.add("show");
});

// Close welcome popup
closePopup.addEventListener("click", function(){
  welcomePopup.classList.remove("show");
});

// Show/Hide password
togglePassword.addEventListener("click", function() {
  if(passwordInput.type === "password"){
    passwordInput.type = "text";
    togglePassword.textContent = "Hide";
  } else {
    passwordInput.type = "password";
    togglePassword.textContent = "Show";
  }
});

// Validation function
function validateEmail(email) {
  var pattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  return pattern.test(email);
}

// Show message with animation
function showMessage(element) {
  element.classList.add("show");
  setTimeout(function(){
    element.classList.remove("show");
  }, 3000);
}

// On form submit
loginForm.addEventListener("submit", function(e){
  e.preventDefault();
  var valid = true;

  if(emailInput.value.trim() === "" || !validateEmail(emailInput.value.trim())){
    showMessage(emailError);
    valid = false;
  }

  if(passwordInput.value.trim().length < 6){
    showMessage(passwordError);
    valid = false;
  }

  if(valid){
    showMessage(successMessage);
    loginForm.reset();
  }
});