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

function getWeekKey(dateText) {
	const date = new Date(dateText);
	const firstDay  = new Date(date.getFullYear(), 0, 1);
	const days = Math.floor((date - firstDay) / 86400000);
	const week = Math.ceil((days + firstDay.getDay() + 1) / 7);
	return date.getFullYear() + "-W" + week;

}

const monthlyTotals = {};
for (const item of expenses) {
	const  month = item.date.slice(0, 7);
		monthlyTotals[month] = (monthlyTotals[month] || 0) + Number(item.amount);
}

const weeklyTotals = {};
for (const item of expenses) {
	const week = getWeekKey(item.date);
	weeklyTotals[week] = (weeklyTotals[week] || 0) + Number(item.amount);
}

const monthlyList = document.getElementById("monthly-list");
for (const month of Object.keys(monthlyTotals)){
	const li = document.createElement("li");
	li.textContent = month + ": " + monthlyTotals[month];
	monthlyList.appendChild(li);
}

const weeklyList = document.getElementById("weekly-list");
for (const week of Object.keys(weeklyTotals)) {
	const li = document.createElement("li");
	li.textContent = week + ": " + weeklyTotals[week];
	weeklyList.appendChild(li);
}


