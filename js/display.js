function display_expenses() {
  const getValues = localStorage.getItem("values");
    const convertGetValues = JSON.parse(getValues) || []
        ;
    
  const display_ul = document.getElementById("display_expenses");
    // console.log(convertGetValues)
    
    display_ul.innerHTML = ""
  convertGetValues.forEach((value) => {
    const description = value.description;
    const amount = value.amount;
    const category = value.category;

    display_ul.innerHTML += `
        <div>
        <b>${category}</b> ${description} <strong>${amount}</strong>
        </div>
        `;
  });
}

export default display_expenses;