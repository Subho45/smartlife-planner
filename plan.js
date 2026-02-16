if(!localStorage.getItem("finance")){
  window.location.href="income.html";
}
function goToTracker(){
  window.location.href = "tracker.html";
}

const user = JSON.parse(localStorage.getItem("user"));
const finance = JSON.parse(localStorage.getItem("finance"));

const income = finance.income;
const saving = finance.saving;

const dailyInvestment = (saving / 30).toFixed(2);
const savingPercent = (saving / income) * 100;

let feasibility = "";

if (savingPercent <= 30) {
  feasibility = "<p class='green'>✅ Healthy savings goal!</p>";
} 
else if (savingPercent <= 50) {
  feasibility = "<p style='color:orange'>⚠ Slightly aggressive but possible.</p>";
} 
else {
  feasibility = "<p class='red'>❗ Too high! Reduce savings target.</p>";
}

document.getElementById("output").innerHTML = `
<p>👤 Welcome, ${user.username}</p>
<p><strong>Monthly Income:</strong> ₹${income}</p>
<p><strong>Target Monthly Savings:</strong> ₹${saving}</p>
<p><strong>You need to invest daily:</strong> ₹${dailyInvestment}</p>
<p><strong>Savings Percentage:</strong> ${savingPercent.toFixed(1)}%</p>
${feasibility}
`;

function logout(){
  localStorage.clear();
  window.location.href="index.html";
}
