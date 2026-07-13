const API_BASE = "/api/expenses";
const token = localStorage.getItem("token");

if (!token) {
  window.location.href = "index.html";
}

document.getElementById("userName").textContent = localStorage.getItem("userName") || "";

const authHeaders = {
  "Content-Type": "application/json",
  Authorization: `Bearer ${token}`
};

document.getElementById("logoutBtn").addEventListener("click", () => {
  localStorage.clear();
  window.location.href = "index.html";
});

async function loadExpenses() {
  const res = await fetch(API_BASE, { headers: authHeaders });
  if (res.status === 401) {
    localStorage.clear();
    window.location.href = "index.html";
    return;
  }
  const expenses = await res.json();
  renderTable(expenses);
}

async function loadSummary() {
  const res = await fetch(`${API_BASE}/meta/summary`, { headers: authHeaders });
  const summary = await res.json();

  document.getElementById("totalAmount").textContent = `₹${summary.total.toFixed(2)}`;
  document.getElementById("totalCount").textContent = summary.count;

  const categoryList = document.getElementById("categoryList");
  categoryList.innerHTML = "";
  Object.entries(summary.byCategory).forEach(([cat, amt]) => {
    const pill = document.createElement("span");
    pill.className = "category-pill";
    pill.textContent = `${cat}: ₹${amt.toFixed(2)}`;
    categoryList.appendChild(pill);
  });
}

function renderTable(expenses) {
  const tbody = document.getElementById("expenseTableBody");
  const emptyMessage = document.getElementById("emptyMessage");
  tbody.innerHTML = "";

  if (expenses.length === 0) {
    emptyMessage.classList.remove("hidden");
    return;
  }
  emptyMessage.classList.add("hidden");

  expenses.forEach((exp) => {
    const row = document.createElement("tr");
    const date = new Date(exp.date).toLocaleDateString();
    row.innerHTML = `
      <td>${exp.title}</td>
      <td>${exp.category}</td>
      <td>₹${exp.amount.toFixed(2)}</td>
      <td>${date}</td>
      <td><button class="delete-btn" data-id="${exp._id}">Delete</button></td>
    `;
    tbody.appendChild(row);
  });

  document.querySelectorAll(".delete-btn").forEach((btn) => {
    btn.addEventListener("click", () => deleteExpense(btn.dataset.id));
  });
}

document.getElementById("expenseForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const title = document.getElementById("title").value;
  const amount = parseFloat(document.getElementById("amount").value);
  const category = document.getElementById("category").value;
  const date = document.getElementById("date").value || undefined;

  await fetch(API_BASE, {
    method: "POST",
    headers: authHeaders,
    body: JSON.stringify({ title, amount, category, date })
  });

  e.target.reset();
  loadExpenses();
  loadSummary();
});

async function deleteExpense(id) {
  await fetch(`${API_BASE}/${id}`, { method: "DELETE", headers: authHeaders });
  loadExpenses();
  loadSummary();
}

loadExpenses();
loadSummary();
