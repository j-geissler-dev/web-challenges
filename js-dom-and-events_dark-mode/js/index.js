console.clear();

const bodyElement = document.querySelector('[data-js="body"]');
/* Step 1: If the `body` has the class "dark", the page displays in dark mode. - no task */

/* Step 2: Select all 3 buttons by their `data-js` attribute. */
const buttonDark = document.querySelector('[data-js="dark-mode-button"]');
const buttonLight = document.querySelector('[data-js="light-mode-button"]');
const buttonToggle = document.querySelector('[data-js="toggle-button"]');

/* Step 3: Add an event listener to each button:
  - The “Switch to Dark Mode” button should add the class "dark" to the `body`.
  - The “Switch to Light Mode” button should remove the class "dark" from the `body`.
  - The “Toggle Mode” button should toggle the "dark" class on the `body`.
  */
buttonDark.addEventListener("click", () => {
  bodyElement.classList.add("dark");
});

buttonLight.addEventListener("click", () => {
  bodyElement.classList.remove("dark");
});

buttonToggle.addEventListener("click", () => {
  bodyElement.classList.toggle("dark");
});
