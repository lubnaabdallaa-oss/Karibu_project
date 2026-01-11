

function recordProcurement() {
  const produceType = document.getElementById("produceType").value;
  if (produceType.length < 2) {
    document.getElementById("msg").innerText = "Produce type must be at least 2 characters";
    return;
  }
  alert("Procurement recorded successfully");
}
