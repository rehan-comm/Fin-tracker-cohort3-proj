// Show username
const naam = document.querySelector(".name");
naam.textContent = localStorage.getItem("username");

// Select elements
const open_form = document.querySelector(".open_add");
const add_form = document.querySelector(".transaction-box");
const close_btn = document.querySelector(".close-btn");

const type = document.querySelector("#type");
const category = document.querySelector("#category");
const desc = document.querySelector("#description");
const amount = document.querySelector("#amount");
const date = document.querySelector("#date");

const form_submit = document.querySelector(".submit-btn");
const t_body = document.querySelector("tbody");

// Income and Expense variables
let totalIncome = 0;
let totalExpense = 0;

// Chart.js configuration
const ctx = document.querySelector("#incomeExpenseChart");

const incomeExpenseChart = new Chart(ctx, {
    type: "bar",

    data: {
        labels: ["Income", "Expense"],

        datasets: [{
            label: "Amount",
            data: [0, 0],
            backgroundColor: ["#22c55e", "#ef4444"],
            borderRadius: 6
        }]
    },

    options: {
        responsive: true,
        scales: {
            y: {
                beginAtZero: true
            }
        }
    }
});

// Update chart function
const updateChart = () => {

    if (type.value === "income") {
        totalIncome += Number(amount.value);
    } 
    else if (type.value === "expense") {
        totalExpense += Number(amount.value);
    }

    incomeExpenseChart.data.datasets[0].data = [
        totalIncome,
        totalExpense
    ];

    incomeExpenseChart.update();
};

// Create transaction function
const createTrans = () => {

    // Form validation
    if (
        desc.value.trim() === "" ||
        amount.value === "" ||
        !Number.isFinite(Number(amount.value)) ||
        Number(amount.value) <= 0 ||
        category.value === "" ||
        date.value === ""
    ) {
        alert("Please fill all fields with valid values");
        return;
    }

    // Remove empty-state row
    const emptyState = t_body.querySelector(".empty-state");

    if (emptyState) {
        emptyState.closest("tr").remove();
    }

    // Create new row
    let tr = document.createElement("tr");

    [date, desc, category, amount].forEach((input) => {
        let td = document.createElement("td");
        td.textContent = input.value;
        tr.append(td);
    });

    // Create delete button
    let action = document.createElement("td");

    action.innerHTML = `
        <button type="button" class="delete-btn">Delete</button>
    `;

    tr.append(action);

    // Add row into table
    t_body.append(tr);

    // Update Income and Expense chart
    updateChart();

    // Clear inputs
    desc.value = "";
    amount.value = "";
    date.value = "";

    // Close form
    add_form.style.display = "none";
};

// Submit transaction
form_submit.addEventListener("click", (e) => {
    e.preventDefault();
    createTrans();
});

// Open form
open_form.addEventListener("click", (e) => {
    e.preventDefault();

    add_form.style.display = "block";
    add_form.style.boxShadow = "0px 0px 200px 200px #444343";
});

// Close form
close_btn.addEventListener("click", (e) => {
    e.preventDefault();
    add_form.style.display = "none";
});