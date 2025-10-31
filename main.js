const button = document.querySelector(".btn");

const input = document.querySelector("#emailInput");

const errorOne = document.querySelector(".error-msg-one");

const errorTwo = document.querySelector(".error-msg-two");

const submit = document.querySelector(".submit-div");

const errorIcon = document.querySelector(".error-icon");

const inputDiv = document.querySelector(".int");

button.addEventListener("click", () => {
  if (input.value == "") {
    errorTwo.style.display = "none";
    input.classList.add("error");
    errorIcon.style.display = "block";
    errorOne.style.display = "block";
  } else if (
    input.value.includes("@gmail.com") ||
    input.value.includes("email.com")
  ) {
    errorIcon.style.display = "none";
    errorOne.style.display = "none";
    errorTwo.style.display = "none";
    input.style.display = "none";
    button.classList.add("btn-animation");
    setTimeout(() => {
      button.style.display = "none";
    }, 3000);
    setTimeout(() => {
      submit.style.display = "block";
    }, 3000);
    input.value = "";
  } else {
    errorOne.style.display = "none";
    input.classList.add("error");
    errorTwo.style.display = "block";
    errorIcon.style.display = "block";
    input.value = "";
  }
});
