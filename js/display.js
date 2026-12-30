function display_expenses() {
  const getValues = localStorage.getItem("values");
  const convertGetValues = JSON.parse(getValues);
  const display_ul = document.getElementById("display_expenses");
  // console.log(convertGetValues)
  convertGetValues.forEach((value) => {
    const description = value[0];
    const amount = value[1];
    const category = value[2];

    display_ul.innerHTML += `
        <div>
        <b>${category}</b> ${description} <strong>${amount}</strong>
        </div>
        `;
  });
}

export default display_expenses;
