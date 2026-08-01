const API_URL = window.location.hostname === "localhost"
    ? "http://127.0.0.1:8000"
    : "https://smart-expense-tracker-pb1t.onrender.com";

const expenseForm = document.getElementById("expenseForm");
const expenseList = document.getElementById("expenseList");
const categoryFilter = document.getElementById("categoryFilter");

const totalAmount = document.getElementById("totalAmount");
const totalCount = document.getElementById("totalCount");


// -----------------------------------------
// LOAD EXPENSES
// -----------------------------------------

async function loadExpenses() {

    const category = categoryFilter.value;

    let url = API_URL;

    if (category) {
        url += `?category=${encodeURIComponent(category)}`;
    }

    try {

        const response = await fetch(url);
        const result = await response.json();

        displayExpenses(result.data);
        updateSummary();

    } catch (error) {

        console.error("Error loading expenses:", error);

        expenseList.innerHTML = `
            <p class="empty-message">
                Unable to connect to the server.
                Make sure FastAPI is running.
            </p>
        `;
    }
}


// -----------------------------------------
// DISPLAY EXPENSES
// -----------------------------------------

function displayExpenses(expenses) {

    expenseList.innerHTML = "";

    if (expenses.length === 0) {

        expenseList.innerHTML = `
            <p class="empty-message">
                No expenses found.
            </p>
        `;

        return;
    }

    expenses.forEach(expense => {

        const item = document.createElement("div");

        item.className = `expense-item ${
            expense.completed ? "completed" : ""
        }`;

        item.innerHTML = `

            <input
                type="checkbox"
                class="expense-checkbox"
                ${expense.completed ? "checked" : ""}
                onchange="toggleComplete(${expense.id})"
            >

            <div class="expense-info">

                <h3>${escapeHTML(expense.title)}</h3>

                <p>
                    ${escapeHTML(expense.category)}
                    •
                    ${expense.date}
                </p>

            </div>

            <div class="expense-amount">
                ₹${Number(expense.amount).toFixed(2)}
            </div>

            <button
                class="edit-btn"
                onclick="editExpense(${expense.id})"
            >
                ✏️ Edit
            </button>

            <button
                class="delete-btn"
                onclick="deleteExpense(${expense.id})"
            >
                🗑️ Delete
            </button>

        `;

        expenseList.appendChild(item);
    });
}


// -----------------------------------------
// ADD EXPENSE
// -----------------------------------------

expenseForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    const expense = {

        title: document.getElementById("title").value,

        amount: Number(
            document.getElementById("amount").value
        ),

        category: document.getElementById("category").value,

        date: document.getElementById("date").value,

        completed: false
    };


    try {

        const response = await fetch(API_URL, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(expense)
        });


        if (!response.ok) {

            alert("Could not add expense.");

            return;
        }


        expenseForm.reset();

        loadExpenses();

    } catch (error) {

        console.error("Error adding expense:", error);

        alert("Could not connect to server.");
    }

});


// -----------------------------------------
// DELETE EXPENSE
// -----------------------------------------

async function deleteExpense(id) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this expense?"
    );

    if (!confirmDelete) {
        return;
    }


    try {

        const response = await fetch(
            `${API_URL}/${id}`,
            {
                method: "DELETE"
            }
        );


        if (!response.ok) {

            alert("Could not delete expense.");

            return;
        }


        loadExpenses();

    } catch (error) {

        console.error("Error deleting expense:", error);

        alert("Could not connect to server.");
    }
}


// -----------------------------------------
// CHECK / UNCHECK
// -----------------------------------------

async function toggleComplete(id) {

    try {

        const response = await fetch(
            `${API_URL}/${id}/complete`,
            {
                method: "PATCH"
            }
        );


        if (!response.ok) {

            alert("Could not update status.");

            return;
        }


        loadExpenses();

    } catch (error) {

        console.error("Error updating status:", error);

        alert("Could not connect to server.");
    }
}


// -----------------------------------------
// EDIT EXPENSE
// -----------------------------------------

async function editExpense(id) {

    try {

        const response = await fetch(API_URL);

        const result = await response.json();

        const expense = result.data.find(
            item => item.id === id
        );


        if (!expense) {

            alert("Expense not found.");

            return;
        }


        const newTitle = prompt(
            "Expense title:",
            expense.title
        );

        if (newTitle === null) return;


        const newAmount = prompt(
            "Amount:",
            expense.amount
        );

        if (newAmount === null) return;


        const newCategory = prompt(
            "Category:",
            expense.category
        );

        if (newCategory === null) return;


        const newDate = prompt(
            "Date (YYYY-MM-DD):",
            expense.date
        );

        if (newDate === null) return;


        const updatedExpense = {

            title: newTitle,

            amount: Number(newAmount),

            category: newCategory,

            date: newDate
        };


        const updateResponse = await fetch(
            `${API_URL}/${id}`,
            {

                method: "PUT",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(updatedExpense)
            }
        );


        if (!updateResponse.ok) {

            alert("Could not update expense.");

            return;
        }


        loadExpenses();

    } catch (error) {

        console.error("Error updating expense:", error);

        alert("Could not connect to server.");
    }
}


// -----------------------------------------
// UPDATE SUMMARY
// -----------------------------------------

async function updateSummary() {

    try {

        const response = await fetch(
            `${API_URL}/summary`
        );

        const result = await response.json();

        totalAmount.textContent =
            `₹${Number(result.total).toFixed(2)}`;


        const expensesResponse =
            await fetch(API_URL);

        const expensesResult =
            await expensesResponse.json();

        totalCount.textContent =
            expensesResult.data.length;

    } catch (error) {

        console.error("Error updating summary:", error);
    }
}


// -----------------------------------------
// CATEGORY FILTER
// -----------------------------------------

categoryFilter.addEventListener(
    "change",
    loadExpenses
);


// -----------------------------------------
// SECURITY HELPER
// -----------------------------------------

function escapeHTML(value) {

    const div = document.createElement("div");

    div.textContent = value;

    return div.innerHTML;
}

// -----------------------------------------
// GO TO ANALYSIS PAGE
// -----------------------------------------

const analysisBtn = document.getElementById("analysisBtn");

if (analysisBtn) {
    analysisBtn.addEventListener("click", function () {
        window.location.href = "/analysis";
    });
}

// -----------------------------------------
// START APPLICATION
// -----------------------------------------

loadExpenses();