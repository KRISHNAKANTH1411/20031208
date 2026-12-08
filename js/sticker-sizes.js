const options = document.querySelectorAll(".size-option");
const status = document.getElementById("selectionStatus");

options.forEach((option) => {
  option.addEventListener("click", () => {
    options.forEach((item) => item.setAttribute("aria-pressed", "false"));
    option.setAttribute("aria-pressed", "true");
    status.textContent = `Selected: ${option.dataset.label} — ${option.dataset.pixels}px wide.`;
  });
});
