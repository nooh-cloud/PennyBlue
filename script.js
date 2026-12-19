const expenses = [];              
const form = document.querySelector("form");

form.addEventListener("submit", function (event) {
	event.preventDefault();

	const date = document.getElementById("date").value;
	const amount = document.getElementById("amount").value;
	if (amount === ""){
		alert("please enter an amount");
		return;
	}
	const note = document.getElementById("note").value;
	const checked = document.querySelector('input[name="category"]:checked');
	const category = checked ? checked.value : "none";

	const expense = { date: date, amount: amount, category: category, note: note  };
	expenses.push(expense);
	console.log(expenses);

	const list = document.getElementById("expense-list");

	const li = document.createElement("li");
	li.textContent = expense.amount + " - " + expense.category;

	list.appendChild(li);
	form.reset();

	let total = 0;
	for (const item of expenses) {
		total = total + Number(item.amount);
	}
	document.getElementById("total").textContent = total;
});
