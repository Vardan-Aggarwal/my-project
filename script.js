const textarea = document.getElementById("text");
const counter = document.getElementById("count");

function updateCount() {
  counter.textContent = textarea.value.length;
}

textarea.addEventListener("input", updateCount);