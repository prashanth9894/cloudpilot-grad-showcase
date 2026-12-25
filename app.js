const filters = document.querySelectorAll("button");
const search = document.getElementById("search");
const exhibits = document.querySelectorAll("article");
let choice = "All";

function render() {
  const query = search.value.trim().toLowerCase();
  let count = 0;
  for (const card of exhibits) {
    card.hidden =
      (choice !== "All" && card.dataset.track !== choice) ||
      !card.textContent.toLowerCase().includes(query);
    if (!card.hidden) count++;
  }
  document.getElementById("total").textContent =
    count === 1 ? "1 exhibit" : count + " exhibits";
}
search.addEventListener("input", render);
for (const button of filters) {
  button.addEventListener("click", () => {
    choice = button.textContent.trim();
    for (const option of filters)
      option.setAttribute("aria-pressed", String(option === button));
    render();
  });
}
