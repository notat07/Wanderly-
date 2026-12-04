const cards = [...document.querySelectorAll(".destination-card")];
const filterButtons = [...document.querySelectorAll(".filter-pill")];
const searchForm = document.getElementById("searchForm");
const destinationInput = document.getElementById("destinationInput");
const seasonSelect = document.getElementById("seasonSelect");
const styleSelect = document.getElementById("styleSelect");
const resultsCount = document.getElementById("resultsCount");
const emptyState = document.getElementById("emptyState");
let activeFilter = "all";

function filterDestinations() {
  const query = destinationInput.value.trim().toLowerCase();
  const season = seasonSelect.value;
  const style = styleSelect.value;
  let visible = 0;
  cards.forEach(card => {
    const matchesText = card.dataset.name.includes(query) || card.textContent.toLowerCase().includes(query);
    const matchesSeason = season === "all" || card.dataset.season.split(" ").includes(season);
    const matchesStyle = (style === "all" || card.dataset.style === style) && (activeFilter === "all" || card.dataset.style === activeFilter);
    const show = matchesText && matchesSeason && matchesStyle;
    card.hidden = !show;
    if (show) visible++;
  });
  resultsCount.textContent = `${String(visible).padStart(2, "0")} destinations`;
  emptyState.hidden = visible !== 0;
}
filterButtons.forEach(button => button.addEventListener("click", () => {
  filterButtons.forEach(item => item.classList.remove("active"));
  button.classList.add("active");
  activeFilter = button.dataset.filter;
  filterDestinations();
}));
searchForm.addEventListener("submit", event => {
  event.preventDefault();
  activeFilter = "all";
  filterButtons.forEach(item => item.classList.toggle("active", item.dataset.filter === "all"));
  filterDestinations();
  document.getElementById("destinations").scrollIntoView({behavior:"smooth"});
});
[seasonSelect, styleSelect].forEach(input => input.addEventListener("change", filterDestinations));

document.querySelectorAll(".save-btn").forEach(button => button.addEventListener("click", () => {
  const saved = button.classList.toggle("saved");
  button.textContent = saved ? "♥" : "♡";
  button.setAttribute("aria-pressed", String(saved));
}));

document.getElementById("plannerForm").addEventListener("submit", event => {
  event.preventDefault();
  const place = document.getElementById("plannerDestination").value;
  const days = document.getElementById("daysSelect").value;
  const mood = document.getElementById("moodSelect").value;
  const ideas = {
    "Adventure": `Spend day one exploring the area, day two on its signature outdoor activity, and use the final day for a relaxed local experience.`,
    "Relaxation": `Keep the first day easy, set aside day two for the best scenic spots, and leave your final day open for cafés, views and rest.`,
    "Culture & food": `Start with local landmarks, explore markets and neighbourhoods next, then save your last day for regional food and a cultural experience.`
  };
  document.getElementById("plannerResult").innerHTML = `<strong>Your ${days} in ${place}:</strong><br>${ideas[mood]} <br><small>Demo itinerary idea — check local conditions and opening times before travelling.</small>`;
});

document.getElementById("menuToggle").addEventListener("click", () => {
  document.getElementById("mainNav").classList.toggle("open");
});
document.querySelectorAll("#mainNav a").forEach(link => link.addEventListener("click", () => document.getElementById("mainNav").classList.remove("open")));
filterDestinations();
