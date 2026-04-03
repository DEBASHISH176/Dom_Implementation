const greetBtn = document.getElementById("greetBtn");
const greetingHeader = document.getElementById("greeting");
const nameInput = document.getElementById("userName");

greetBtn.addEventListener("click", () => {
  const name = nameInput.value;
  if (name.trim() !== "") {
    greetingHeader.innerText = `Hello, ${name}`;
  } else {
    alert("Please enter a name first!");
  }
});

function changeColor(boxId, color) {
  const box = document.getElementById(boxId);

  box.style.backgroundColor = color;

  if (color === "blue" || color === "red") {
    box.style.color = "white";
  } else {
    box.style.color = "black";
  }
}
