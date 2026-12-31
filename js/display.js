function display_expenses(expenses) {
  const display_ul = document.getElementById("display_expenses");
  // console.log(convertGetValues)

  display_ul.innerHTML = "";
  expenses.forEach((value, index) => {
    const description = value.description;
    const amount = value.amount;
    const category = value.category;

    display_ul.innerHTML += `
        <div>
        <b>${category}</b> ${description} <strong>${amount}</strong>
        <button type="button" class="delete-btn" data-index="${index}">
        Delete
      </button>
        </div>
        `;
  });
}

export default display_expenses;
