// ===============================
// Tiffin Tracker
// ===============================

// Load Data
let rate = Number(localStorage.getItem("rate")) || 70;
let history = JSON.parse(localStorage.getItem("history")) || [];

// Set Rate Input
document.getElementById("rate").value = rate;

// Save Rate
function saveRate() {
  rate = Number(document.getElementById("rate").value);

  localStorage.setItem("rate", rate);

  loadData();

  alert("Rate Updated Successfully");
}

// Today's Date

function getToday() {
  const today = new Date();

  return today.toISOString().split("T")[0];
}

// Mark Today's Meal

function markMeal(status) {
  const today = getToday();

  const already = history.find((item) => item.date === today);

  if (already) {
    alert("Today's entry already exists.");

    return;
  }

  history.push({
    date: today,

    ate: status,
  });

  localStorage.setItem("history", JSON.stringify(history));

  loadData();
}

// Load Everything

function loadData() {
  document.getElementById("rateText").innerText = rate;

  let totalMeals = history.filter((item) => item.ate).length;

  document.getElementById("totalMeals").innerText = totalMeals;

  document.getElementById("totalAmount").innerText = totalMeals * rate;

  renderHistory();
}

// History Table

function renderHistory() {
  const table = document.getElementById("historyTable");

  table.innerHTML = "";

  history
    .slice()
    .reverse()
    .forEach((item) => {
      const row = document.createElement("tr");

      row.innerHTML = `
                <td>${item.date}</td>

                <td class="${item.ate ? "status-yes" : "status-no"}">
                    ${item.ate ? "🍱 Ate" : "❌ Missed"}
                </td>
            `;

      table.appendChild(row);
    });
}

// Initial Load

loadData();
