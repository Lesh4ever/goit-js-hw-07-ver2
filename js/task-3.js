const input = document.querySelector("#name-input");
const title = document.querySelector("#name-output");

const inputValue = input.addEventListener("input", handlerInput);

function handlerInput(event) {
  const name = event.target.value.trim();
  return (title.textContent = name === "" ? "Anonimus" : name);
}
