const saved = localStorage.getItem("pennyblue-expenses");
const expenses = saved ? JSON.parse(saved) : [];


const totals = {};

for (const item of expenses) {
	const month = item.date.slice(0, 7);
	totals[month] = (totals[month] || 0) + Number(item.amount);
	}

const list = document.getElementById("monthly-list");
for (const month of Object.keys(totals)) {
	const li = document.createElement("li");
	li.textContent = month + ": " + totals[month];
	list.appendChild(li);

}
