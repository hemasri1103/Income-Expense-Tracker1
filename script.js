let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

const form = document.getElementById("transactionForm");
const description = document.getElementById("description");
const amount = document.getElementById("amount");
const type = document.getElementById("type");
const category = document.getElementById("category");
const date = document.getElementById("date");
const errorMessage = document.getElementById("errorMessage");
const transactionList = document.getElementById("transactionList");
const search = document.getElementById("search");

function saveTransactions() {
    localStorage.setItem("transactions", JSON.stringify(transactions));
}

function updateSummary() {
    let income = 0;
    let expense = 0;

    transactions.forEach(transaction => {
        if (transaction.type === "income") {
            income += transaction.amount;
        } else {
            expense += transaction.amount;
        }
    });

    document.getElementById("totalIncome").textContent = "₹" + income;
    document.getElementById("totalExpense").textContent = "₹" + expense;
    document.getElementById("balance").textContent = "₹" + (income - expense);
}

function displayTransactions(searchText = "") {
    transactionList.innerHTML = "";

    const filtered = transactions.filter(transaction =>
        transaction.description.toLowerCase().includes(searchText.toLowerCase()) ||
        transaction.category.toLowerCase().includes(searchText.toLowerCase())
    );

    if (filtered.length === 0) {
        transactionList.innerHTML = "<p>No transactions found.</p>";
        return;
    }

    filtered.forEach(transaction => {
        const item = document.createElement("div");

        item.innerHTML = `
            <strong>${transaction.description}</strong> -
            ₹${transaction.amount} -
            ${transaction.type} -
            ${transaction.category} -
            ${transaction.date}
            <button onclick="deleteTransaction(${transaction.id})">Delete</button>
        `;

        transactionList.appendChild(item);
    });
}

form.addEventListener("submit", function(event) {
    event.preventDefault();

    if (
        description.value.trim() === "" ||
        amount.value === "" ||
        Number(amount.value) <= 0 ||
        category.value.trim() === "" ||
        date.value === ""
    ) {
        errorMessage.textContent = "Please enter all details correctly!";
        return;
    }

    const transaction = {
        id: Date.now(),
        description: description.value.trim(),
        amount: Number(amount.value),
        type: type.value,
        category: category.value.trim(),
        date: date.value
    };

    transactions.push(transaction);

    saveTransactions();
    updateSummary();
    displayTransactions();

    form.reset();
    errorMessage.textContent = "";
});

function deleteTransaction(id) {
    transactions = transactions.filter(transaction => transaction.id !== id);

    saveTransactions();
    updateSummary();
    displayTransactions(search.value);
}

search.addEventListener("input", function() {
    displayTransactions(search.value);
});

updateSummary();
displayTransactions();
