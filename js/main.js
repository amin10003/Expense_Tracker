import Expense from "./class/expense.js";
import display_expenses from "./display.js";
let expenses = JSON.parse(localStorage.getItem("values")) || [];
display_expenses();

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
    const newExpense = new Expense(description_input, amount_input,cate_input)
  expenses.push(newExpense);
  localStorage.setItem("values", JSON.stringify(expenses));

  console.log(expenses);
  display_expenses();
});
