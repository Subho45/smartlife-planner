function login(){
  const username=document.getElementById("username").value;
  const phone=document.getElementById("phone").value;

  if(username=="" || phone==""){
    document.getElementById("error").innerText="Fill all fields";
    return;
  }
  if(!/^[0-9]{10}$/.test(phone)){
    document.getElementById("error").innerText="Enter valid 10-digit phone";
    return;
  }

  localStorage.setItem("user",JSON.stringify({username,phone}));
  window.location.href="income.html";
}