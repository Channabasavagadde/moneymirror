function showMessage() {
    alert("Welcome to MONEY MIRROR! Your financial journey starts here.");
}
function calculateMoney() {
    const income = Number(document.getElementById("income").value);
    const expenses = Number(document.getElementById("expenses").value);

    if (income <= 0 || expenses < 0) {
        alert("Please enter valid income and expenses.");
        return;
    }

    const balance = income - expenses;
    const savings = (balance / income) * 100;

    document.getElementById("showIncome").textContent =
        "₹" + income.toLocaleString("en-IN");

    document.getElementById("showExpenses").textContent =
        "₹" + expenses.toLocaleString("en-IN");

    document.getElementById("showBalance").textContent =
        "₹" + balance.toLocaleString("en-IN");

    document.getElementById("showSavings").textContent =
        savings.toFixed(1) + "%";

    document.getElementById("moneyMessage").textContent =
        balance >= 0
        ? "Great! You have money left after expenses."
        : "Your expenses are higher than your income.";

    // Update chart only if Chart.js and canvas are available
    const canvas = document.getElementById("moneyChart");

    if (typeof Chart !== "undefined" && canvas) {
        if (window.moneyChart) {
            window.moneyChart.destroy();
        }

        window.moneyChart = new Chart(canvas, {
            type: "bar",
            data: {
                labels: ["Income", "Expenses", "Balance"],
                datasets: [{
                    label: "Amount (₹)",
                    data: [income, expenses, balance],
                    backgroundColor: ["#176b55", "#f59e0b", "#0e9f91"]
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
    }
}
function simulateFuture() {
    const savings = Number(document.getElementById("currentSavings").value);
    const purchase = Number(document.getElementById("purchaseAmount").value);
    const target = Number(document.getElementById("monthlyTarget").value);

    if (savings < 0 || purchase <= 0 || target <= 0) {
        alert("Please enter valid amounts.");
        return;
    }

    const remaining = savings - purchase;
    const amountNeeded = Math.max(0, purchase - savings);
    const months = Math.ceil(amountNeeded / target);

    document.getElementById("remainingMoney").textContent =
        "Remaining Money After Purchase: ₹" +
        remaining.toLocaleString("en-IN");

    document.getElementById("goalTime").textContent =
        "Additional Saving Time: " + months + " months";

    document.getElementById("futureMessage").textContent =
        amountNeeded === 0
        ? "You already have enough savings for this purchase."
        : "You need to save ₹" +
          amountNeeded.toLocaleString("en-IN") +
          " more before making this purchase.";
}
function checkEmergency() {
    const savings = Number(
        document.getElementById("emergencySavings").value
    );

    const expense = Number(
        document.getElementById("emergencyExpense").value
    );

    if (
        document.getElementById("emergencySavings").value === "" ||
        document.getElementById("emergencyExpense").value === "" ||
        savings < 0 ||
        expense <= 0
    ) {
        alert("Please enter valid amounts.");
        return;
    }

    const balance = savings - expense;

    document.getElementById("emergencyBalance").textContent =
        "Balance After Emergency: ₹" +
        balance.toLocaleString("en-IN");

    document.getElementById("emergencyMessage").textContent =
        balance >= 0
        ? "You have enough emergency savings for this expense."
        : "Your emergency savings are not enough. You need ₹" +
          Math.abs(balance).toLocaleString("en-IN") +
          " more.";
}
function calculateGoal() {
    const name = document.getElementById("goalName").value;
    const amountInput = document.getElementById("goalAmount").value;
    const savedInput = document.getElementById("goalSaved").value;
    const monthlyInput = document.getElementById("goalMonthly").value;

    const amount = Number(amountInput);
    const saved = Number(savedInput);
    const monthly = Number(monthlyInput);

    if (
        amountInput === "" ||
        savedInput === "" ||
        monthlyInput === "" ||
        amount <= 0 ||
        saved < 0 ||
        saved > amount ||
        monthly <= 0
    ) {
        alert("Please enter valid goal amounts.");
        return;
    }

    const remaining = amount - saved;
    const months = Math.ceil(remaining / monthly);

    document.getElementById("goalRemaining").textContent =
        "Remaining for " + name + ": ₹" +
        remaining.toLocaleString("en-IN");

    document.getElementById("goalMonths").textContent =
        "Estimated Completion: " + months + " months";

    document.getElementById("goalAdvice").textContent =
        remaining === 0
        ? "Congratulations! You have already reached your goal."
        : "Save ₹" + monthly.toLocaleString("en-IN") +
          " every month to reach your goal.";
}
function checkQuiz() {
    const answer = document.querySelector(
        'input[name="q1"]:checked'
    );

    const result = document.getElementById("quizResult");

    if (!answer) {
        result.textContent = "Please select an answer first.";
        return;
    }

    if (answer.value === "a") {
        result.textContent = "Correct! Great job! You earned 10 points.";
    } else {
        result.textContent = "Incorrect. Please try again!";
    }
}
function generateReport() {
    const income = Number(
        document.getElementById("income").value
    );

    const expenses = Number(
        document.getElementById("expenses").value
    );

    if (
        document.getElementById("income").value === "" ||
        document.getElementById("expenses").value === "" ||
        income < 0 ||
        expenses < 0
    ) {
        alert("Please calculate your monthly money first.");
        return;
    }

    const balance = income - expenses;

    const savingsRate = income > 0
        ? (balance / income) * 100
        : 0;

    document.getElementById("reportResult").innerHTML = `
        <h3>My Financial Summary</h3>
        <p>Monthly Income: ₹${income.toLocaleString("en-IN")}</p>
        <p>Monthly Expenses: ₹${expenses.toLocaleString("en-IN")}</p>
        <p>Available Balance: ₹${balance.toLocaleString("en-IN")}</p>
        <p>Savings Rate: ${savingsRate.toFixed(1)}%</p>
    `;
}