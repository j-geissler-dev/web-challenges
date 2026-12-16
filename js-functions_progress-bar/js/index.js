console.clear();

const progressBar = document.querySelector('[data-js="progress-bar"]');

function calculateScrollPercentage() {
  const progressPercentage =
    (window.scrollY / (document.body.clientHeight - window.innerHeight)) * 100;

  return progressPercentage;
}

document.addEventListener("scroll", () => {
  const percentage = calculateScrollPercentage();
  progressBar.style.width = percentage + "%";
});
