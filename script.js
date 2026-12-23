const saved = localStorage.getItem("pennyblue-expenses");
const expenses = saved ? JSON.parse(saved) : [];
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
	localStorage.setItem("pennyblue-expenses", JSON.stringify(expenses));
	render();
	console.log(expenses);
	form.reset();


});

render();


function render() {
	const list = document.getElementById("expense-list");
	list.innerHTML = "";
	let total = 0;

	for (const item of expenses) {
		const li = document.createElement("li");
		li.textContent = item.amount + " - " + item.category;
		list.appendChild(li);
		total = total + Number(item.amount);
	}

	document.getElementById("total").textContent = total;
}
