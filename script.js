const form = document.querySelector("form");

form.addEventListener("submit", function (event) {
	event.preventDefault();
const amount =	document.getElementById("amount").value;
	console.log("Amount:", amount);

});
