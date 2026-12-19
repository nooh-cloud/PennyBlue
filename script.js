const expenses = [];              
const form = document.querySelector("form");

form.addEventListener("submit", function (event) {
	event.preventDefault();

	const date = document.getElementById("date").value;
	const amount = document.getElementById("amount").value;
	const note = document.getElementById("note").value;
	const checked = document.querySelector('input[name="category"]:checked');
	const category = checked ? checked.value : "none";

	const expense = { date: date, amount: amount, category: category, note: note  };
	expenses.push(expense);
	console.log(expenses);
});
