// Starting

const colorBox = document.getElementById("color-box");
const colorCode = document.getElementById("color-code");
const button = document.getElementById("generate-btn");
const hexChars = "0123456789ABCDEF";

button.addEventListener("click", function () {
  let hexColor = "#";
  for (let i = 0; i < 6; i++) {
    const randomIndex = Math.floor(Math.random() * hexChars.length);
    hexColor += hexChars[randomIndex];
  }
  colorBox.style.backgroundColor = hexColor;
  colorCode.textContent - hexColor;
});

//End
