//your JS code here. If required.
const ageInput = document.getElementById("age");
const nameInput = document.getElementById("name");
const btn = document.getElementById("btn");

// Promise that resolves/rejects after a 4-second delay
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

btn.addEventListener("click", function (event) {
  event.preventDefault(); // stop the form from actually submitting

  const ageValue = ageInput.value.trim();
  const nameValue = nameInput.value.trim();

  // 1) Validation: empty inputs
  if (ageValue === "" || nameValue === "") {
    alert("Please enter valid details.");
    return;
  }

  // 2) Promise chain
  checkAge(Number(ageValue), nameValue)
    .then((message) => {
      alert(message); // "Welcome, <name>. You can vote."
    })
    .catch((message) => {
      alert(message); // "Oh sorry <name>. You aren't old enough."
    });
});