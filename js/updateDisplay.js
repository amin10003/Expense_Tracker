import display_expenses from "./display.js";

function updateDisplay(tracker) {
  const category_filter = document.getElementById("category_seelction_filter");

  const category = category_filter.value;

  if (category === "") {
    display_expenses(tracker.expenses);
  } else {
    display_expenses(tracker.filterExpense(category));
  }
}

export default updateDisplay;