let activeType = "expense";
let transactions = [];

const descriptionInput = document.getElementById("desc-input");
const amountInput = document.getElementById("amount");
const dateInput = document.getElementById("date");
const typeText = document.getElementById("entry-type-text");
const btnSubmit = document
  .getElementById("btn-submit")
  .addEventListener("click", handleType);

function switchTab(type) {
  activeType = type;
  const btnExpense = document.getElementById("btn-expense");
  const btnIncome = document.getElementById("btn-income");

  if (type === "expense") {
    // Set Expense to Active (Rose)
    btnExpense.className =
      "tab-btn w-full rounded-lg px-4 py-2 bg-rose-600 text-white font-bold transition-all";
    // Set Income to Inactive (Dark)
    btnIncome.className =
      "tab-btn w-full rounded-lg px-4 py-2 bg-zinc-800 text-white hover:bg font-bold transition-all";
    typeText.innerText = "Expense";
  } else {
    // Set Income to Active
    btnIncome.className =
      "tab-btn w-full rounded-lg px-4 py-2 bg-rose-600 hover:bg-rose-500 text-white font-bold transition-all";
    // Set Expense to Inactive
    btnExpense.className =
      "tab-btn w-full rounded-lg px-4 py-2 bg-zinc-800 text-white hover:bg font-bold transition-all";
    typeText.innerText = "Income";
  }
  console.log("Active Type", activeType);
}

function handleType() {
  if (descriptionInput.value.trim() === "") {
    alert("Description required");
    return;
  }

  if (+amountInput.value <= 0) {
    alert("Input amount must be greater than 0");
    return;
  }

  if (!dateInput.value) {
    alert("Date required");
    return;
  }

  addTransaction(activeType);

  descriptionInput.value = "";
  amountInput.value = "";
  dateInput.value = "";
}

function addTransaction(type) {
  transactions.push({
    id: Date.now(),
    type,
    description: descriptionInput.value,
    amount: +amountInput.value,
    date: dateInput.value,
  });

  console.log("Transactions:", transactions);
  render();
}

function renderTotals() {
  let totalIncome = 0;
  let totalExpense = 0;

  transactions.forEach((transactions) => {
    if (transactions.type === "income") totalIncome += transactions.amount;
    else totalExpense += transactions.amount;
  });

  const balance = totalIncome - totalExpense;

  document.getElementById("total-income").textContent = `$${totalIncome.toFixed(
    2
  )}`;
  document.getElementById(
    "total-expense"
  ).textContent = `$${totalExpense.toFixed(2)}`;
  document.getElementById("balance").textContent = `$${balance.toFixed(2)}`;
}

function renderExpenseCard() {
  const cardContainer = document.getElementById("card-container");
  cardContainer.innerHTML = "";

  transactions.forEach((transactions) => {
    const card = document.createElement("div");
    card.className = `flex justify-between items-center ${
      transactions.type === "income" ? "bg-emerald-600" : "bg-rose-600"
    } rounded-lg px-4`;
    card.innerHTML = `
                <div class="flex flex-col py-2">
                    <h1 class="text-lg font-bold">${
                      transactions.description
                    }</h1>
                    <p class="text-sm font-semibold">${transactions.date}</p>
                  </div>
                  <div class="flex items-center">
                    <h1 class="text-lg font-bold">
                      <i class="fa-solid fa-dollar-sign"></i> ${transactions.amount.toFixed(
                        2
                      )}
                    </h1>
                    <i
                      onclick="deleteTransaction(${transactions.id})"
                      class="fa-solid fa-trash text-lg font-semibold ml-6 px-2 py-2 rounded-lg hover:text-rose-900"></i>
                  </div>
      `;
    cardContainer.append(card);
  });
}

function deleteTransaction(id) {
  transactions = transactions.filter((transactions) => transactions.id !== id);
  render();
}

function render() {
  renderTotals();
  renderExpenseCard();
}
