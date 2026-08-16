"use strict";
const loginBtn = document.querySelector("#Login");
const registerBtn = document.querySelector("#Register");
const loginForm = document.querySelector(".login-form");
const registerForm = document.querySelector(".register-form");

loginBtn.addEventListener("click", function () {
  loginBtn.style.backgroundColor = "#1a010a";
  registerBtn.style.backgroundColor = "rgba(255, 255, 255, 0.2)";

  loginForm.style.left = "50%";
  registerForm.style.left = "-50%";

  loginForm.style.opacity = 1;
  registerForm.style.opacity = 0;
});
registerBtn.addEventListener("click", function () {
  loginBtn.style.backgroundColor = "rgba(255, 255, 255, 0.2)";
  registerBtn.style.backgroundColor = "#1a010a";

  loginForm.style.left = "150%";
  registerForm.style.left = "50%";

  loginForm.style.opacity = 0;
  registerForm.style.opacity = 1;
});
