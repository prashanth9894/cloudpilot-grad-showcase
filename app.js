const filters = document.querySelectorAll("button");
const exhibits = document.querySelectorAll("article");

for (const button of filters) {
  button.addEventListener("click", () => {
    const choice = button.textContent.trim();
    for (const option of filters)
      option.setAttribute("aria-pressed", String(option === button));
    let count = 0;
    for (const exhibit of exhibits) {
      exhibit.hidden = choice !== "All" && exhibit.dataset.track !== choice;
      if (!exhibit.hidden) count++;
    }
    document.getElementById("total").textContent = count + " exhibits";
  });
}
