const form = document.querySelector(".login-form");

form.addEventListener("submit", handlesubmit);

function handlesubmit(event) {
  event.preventDefault();
  const email = event.target.elements.email.value.trim();
  const pass = event.target.elements.password.value.trim();

  if ((email === "") & (pass === "")) {
    return alert("All form fields must be filled in");
  }
  return console.log({
    email: email,
    password: pass,
  });
}

form.reset();
