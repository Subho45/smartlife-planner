if (!localStorage.getItem("finance")) {
  window.location.href = "income.html";
}

const finance = JSON.parse(localStorage.getItem("finance"));
const monthlyTarget = finance.saving;

let investments = JSON.parse(localStorage.getItem("investments")) || [];

function addInvestment() {
  const amount = parseFloat(document.getElementById("todayAmount").value);

  if (isNaN(amount) || amount <= 0) {
    alert("Enter valid amount");
    return;
  }

  investments.push(amount);
  localStorage.setItem("investments", JSON.stringify(investments));

  calculatePlan();
}

function calculatePlan() {
  const totalInvested = investments.reduce((a, b) => a + b, 0);
  const daysPassed = investments.length;
  const daysInMonth = 30;
  const daysRemaining = daysInMonth - daysPassed;

  const remainingAmount = monthlyTarget - totalInvested;

  let newDailyRequired = 0;
  if (daysRemaining > 0) {
    newDailyRequired = remainingAmount / daysRemaining;
  }

  let status = "";
  const idealDaily = monthlyTarget / 30;

  if (totalInvested >= monthlyTarget) {
    status = "<p class='green'>🎉 Goal Achieved!</p>";
  } else if ((totalInvested / daysPassed) >= idealDaily) {
    status = "<p style='color:green'>✅ You are on track!</p>";
  } else {
    status = "<p class='red'>⚠ You are behind schedule!</p>";
  }

  document.getElementById("trackerOutput").innerHTML = `
    <p><strong>Monthly Target:</strong> ₹${monthlyTarget}</p>
    <p><strong>Total Invested So Far:</strong> ₹${totalInvested}</p>
    <p><strong>Days Passed:</strong> ${daysPassed}</p>
    <p><strong>Days Remaining:</strong> ${daysRemaining}</p>
    <p><strong>Remaining Amount:</strong> ₹${remainingAmount}</p>
    <p><strong>New Required Daily Investment:</strong> ₹${newDailyRequired.toFixed(2)}</p>
    ${status}
  `;
}

function logout(){
  localStorage.clear();
  window.location.href="index.html";
}

calculatePlan();
