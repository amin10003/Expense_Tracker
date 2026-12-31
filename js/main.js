import Expense from "./class/expense.js";
import display_expenses from "./display.js";
import Expense_tracker from "./class/expenseTracker.js";
import updateDisplay from "./updateDisplay.js";

const tracker = new Expense_tracker();

let expenses = JSON.parse(localStorage.getItem("values")) || [];
tracker.expenses = [...expenses];
display_expenses(tracker.expenses);

// console.log("Expenses:", tracker.expenses);
// console.log("Calculated total:", tracker.totalExpense());

const category_filter = document.getElementById("category_seelction_filter");

category_filter.addEventListener("change", () => {
  updateDisplay(tracker);
});

const totalElement = document.getElementById("totalExpenses");
totalElement.textContent = tracker.totalExpense();

const form = document.getElementById("expense_form");
// console.log(form)

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const description_input = document
    .getElementById("expense_description")
    .value.trim();
  const amount_input = Number(
    document.getElementById("expense_amount").value.trim(),
  );
  const cate_input = document.getElementById("category_seelction").value.trim();
  //   const values = [description_input, amount_input, cate_input];
  const newExpense = new Expense(description_input, amount_input, cate_input);
  // expenses.push(newExpense);
  tracker.addExpense(newExpense);
  localStorage.setItem("values", JSON.stringify(tracker.expenses));

  updateDisplay(tracker);
  totalElement.textContent = tracker.totalExpense();

  form.reset();
  // console.log(expenses);

  // console.log(tracker.totalExpense());
});

//Remove expense method implementation

const display_ul = document.getElementById("display_expenses");

display_ul.addEventListener("click", (e) => {
  if (e.target.classList.contains("delete-btn")) {
    const index = Number(e.target.dataset.index);

    const expense = tracker.expenses[index];

    tracker.removeExpense(expense);

    localStorage.setItem("values", JSON.stringify(tracker.expenses));

    updateDisplay(tracker);

    totalElement.textContent = tracker.totalExpense();
  }
});
