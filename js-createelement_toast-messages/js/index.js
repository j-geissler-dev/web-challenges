console.clear();

const toastContainer = document.querySelector('[data-js="toast-container"]');
const addButton = document.querySelector('[data-js="add-button"]');
const clearButton = document.querySelector('[data-js="clear-button"]');

addButton.addEventListener("click", () => {
  const message = document.createElement("li");
  message.textContent = "I'm a toast message";
  message.classList.add("toast-container__message");
  // Exercise: Append a new entry to the toast messages container
  toastContainer.append(message);
});

clearButton.addEventListener("click", () => {
  toastContainer.innerHTML = "";
  // ? alternativ: toastContainer.textContent = "";
  // Exercise: Clear the stack of toast messages
});
