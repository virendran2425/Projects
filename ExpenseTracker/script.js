document.addEventListener('DOMContentLoaded', () => {
    const expenseForm = document.getElementById('expense-form');
    const expenseNameInput = document.getElementById('expense-name');
    const expenseAmountInput = document.getElementById('expense-amount');
    const expenseList = document.getElementById('expense-list');
    const totalAmountDisplay = document.getElementById('total-amount');

    let expenses = JSON.parse(localStorage.getItem('expenses')) || [];
    let totalAmount = calculateTotal();

    renderExpenses();

    expenseForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = expenseNameInput.value.trim();
        const amount = parseFloat(expenseAmountInput.value);

        if (name && !isNaN(amount) && amount > 0) {
            const newExpense = {
                id: Date.now(),
                name,
                amount
            };

            expenses.push(newExpense);
            saveExpensesToLocalStorage();
            renderExpenses();
            updateTotal();

            expenseNameInput.value = '';
            expenseAmountInput.value = '';
            expenseNameInput.focus(); // Return focus to name input
        }
    });

    function renderExpenses() {
        expenseList.innerHTML = '';
        expenses.forEach(expense => {
            const li = document.createElement('li');
            li.innerHTML = `
                <span>${expense.name} - $${expense.amount.toFixed(2)}</span>
                <button data-id="${expense.id}" aria-label="Delete ${expense.name}">Delete</button>
            `;
            expenseList.appendChild(li);
        });

        // Add delete event listeners to new buttons
        expenseList.querySelectorAll('button').forEach(button => {
            button.addEventListener('click', handleDelete);
        });
    }

    function updateTotal() {
        totalAmount = calculateTotal();
        totalAmountDisplay.textContent = totalAmount.toFixed(2);
    }

    function calculateTotal() {
        return expenses.reduce((total, expense) => total + expense.amount, 0);
    }

    function saveExpensesToLocalStorage() {
        localStorage.setItem('expenses', JSON.stringify(expenses));
    }

    function handleDelete(e) {
        const id = parseInt(e.target.getAttribute('data-id'));
        expenses = expenses.filter(expense => expense.id !== id);
        saveExpensesToLocalStorage();
        renderExpenses();
        updateTotal();
    }

    // Event delegation for delete buttons (more efficient)
    expenseList.addEventListener('click', (e) => {
        if (e.target.tagName === 'BUTTON') {
            handleDelete(e);
        }
    });
});
