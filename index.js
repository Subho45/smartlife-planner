if(!localStorage.getItem("user")){
  window.location.href="index.html";
}
function saveData(){
  const income=parseFloat(document.getElementById("income").value);
  const saving=parseFloat(document.getElementById("saving").value);

  if(saving>income){
    alert("Savings cannot be more than income!");
    return;
  }

  localStorage.setItem("finance",JSON.stringify({income,saving}));
  window.location.href="plan.html";
}