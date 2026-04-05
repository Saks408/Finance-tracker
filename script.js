const roleSelect = document.getElementById('roleSelect');
const formSection = document.getElementById('formSection');
const transactionTableBody = document.getElementById('transactionTableBody');
const addBtn = document.getElementById('addBtn');

const titleInput = document.getElementById('title');
const amountInput = document.getElementById('amount');
const typeInput = document.getElementById('type');
const categoryInput = document.getElementById('category');
const dateInput = document.getElementById('date');
const searchInput = document.getElementById('search');
const filterCategory = document.getElementById('filterCategory');

let transactions = [
  {
    date: '2026-04-03',
    title: 'Groceries',
    type: 'expense',
    category: 'Food',
    amount: 2000
  },
  {
    date: '2026-04-02',
    title: 'Salary',
    type: 'income',
    category: 'Salary',
    amount: 45000
  },
  {
    date: '2026-04-01',
    title: 'Movie',
    type: 'expense',
    category: 'Entertainment',
    amount: 1500
  },
  {
    date: '2026-03-29',
    title: 'Shopping',
    type: 'expense',
    category: 'Shopping',
    amount: 3000
  }
];

function renderTransactions() {
  transactionTableBody.innerHTML = '';

  let filteredTransactions = transactions.filter(transaction => {
    const matchesSearch = transaction.title
      .toLowerCase()
      .includes(searchInput.value.toLowerCase());

    const matchesCategory =
      filterCategory.value === 'All' ||
      transaction.category === filterCategory.value;

    return matchesSearch && matchesCategory;
  });

  filteredTransactions.forEach((transaction, index) => {
    const row = document.createElement('tr');

    row.innerHTML = `
      <td>${transaction.date}</td>
      <td>${transaction.title}</td>
      <td>
        <span class="${
          transaction.type === 'income'
            ? 'income-badge'
            : 'expense-badge'
        }">
          ${transaction.type}
        </span>
      </td>
      <td>${transaction.category}</td>
      <td>Rs. ${transaction.amount}</td>
      <td>
        <button class="delete-btn" onclick="deleteTransaction(${index})">
          Delete
        </button>
      </td>
    `;

    transactionTableBody.appendChild(row);
  });

  updateSummary();
}

function deleteTransaction(index) {
  transactions.splice(index, 1);
  renderTransactions();
}

addBtn.addEventListener('click', () => {
  if (
    titleInput.value === '' ||
    amountInput.value === '' ||
    dateInput.value === ''
  ) {
    alert('Please fill all fields');
    return;
  }

  const newTransaction = {
    date: dateInput.value,
    title: titleInput.value,
    type: typeInput.value,
    category: categoryInput.value,
    amount: Number(amountInput.value)
  };

  transactions.unshift(newTransaction);
  renderTransactions();

  titleInput.value = '';
  amountInput.value = '';
  dateInput.value = '';
});

function updateSummary() {
  let totalIncome = 0;
  let totalExpense = 0;

  transactions.forEach(transaction => {
    if (transaction.type === 'income') {
      totalIncome += transaction.amount;
    } else {
      totalExpense += transaction.amount;
    }
  });

  document.getElementById('income').textContent = `Rs. ${totalIncome}`;
  document.getElementById('expense').textContent = `Rs. ${totalExpense}`;
  document.getElementById('balance').textContent = `Rs. ${totalIncome - totalExpense}`;
}

roleSelect.addEventListener('change', () => {
  if (roleSelect.value === 'viewer') {
    formSection.style.display = 'none';
  } else {
    formSection.style.display = 'grid';
  }
});

searchInput.addEventListener('input', renderTransactions);
filterCategory.addEventListener('change', renderTransactions);

const balanceChart = document.getElementById('balanceChart');

new Chart(balanceChart, {
  type: 'line',
  data: {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May'],
    datasets: [
      {
        label: 'Balance Trend',
        data: [5000, 12000, 18000, 15000, 25000],
        borderColor: '#3b82f6',
        backgroundColor: 'rgba(59,130,246,0.2)',
        fill: true,
        tension: 0.4
      }
    ]
  },
  options: {
    responsive: true,
    maintainAspectRatio: false
  }
});

const expenseChart = document.getElementById('expenseChart');

new Chart(expenseChart, {
  type: 'doughnut',
  data: {
    labels: ['Food', 'Shopping', 'Bills', 'Entertainment'],
    datasets: [
      {
        data: [30, 25, 20, 25],
        backgroundColor: ['#60a5fa', '#86efac', '#fde68a', '#fca5a5']
      }
    ]
  },
  options: {
    responsive: true,
    maintainAspectRatio: false
  }
});

renderTransactions();