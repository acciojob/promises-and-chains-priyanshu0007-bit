const ageInput  = document.getElementById("age");
const nameInput = document.getElementById("name");
const form      = document.getElementById("voteForm");

function checkAge(age, name) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (age > 18) {
        resolve(`Welcome, ${name}. You can vote.`);
      } else {
        reject(`Oh sorry ${name}. You aren't old enough.`);
      }
    }, 4000);
  });
}

form.addEventListener("submit", function (event) {
  event.preventDefault(); // prevent page reload

  const ageValue  = ageInput.value.trim();
  const nameValue = nameInput.value.trim();

  // Validation: both fields must be filled
  if (ageValue === "" || nameValue === "") {
    alert("Please enter valid details.");
    return;
  }

  // Promise chain
  checkAge(Number(ageValue), nameValue)
    .then((msg) => alert(msg))
    .catch((msg) => alert(msg));
});