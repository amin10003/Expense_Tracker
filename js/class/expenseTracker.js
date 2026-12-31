class Expense_tracker {
  constructor() {
    this.expenses = [];
  }
  addExpense(expense) {
    this.expenses.push(expense);
  }
  removeExpense(expense) {
    const index = this.expenses.indexOf(expense);
    if (index !== -1) {
      this.expenses.splice(index, 1);
    }
  }
  filterExpense(category) {
    return this.expenses.filter((expense) => {
      return expense.category === category;
    });
  }
  totalExpense() {
    return this.expenses.reduce((initial, expense) => {
      return initial + expense.amount;
    }, 0);
  }
}

export default Expense_tracker;
