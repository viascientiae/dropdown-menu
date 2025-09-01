const headerElement = document.createElement("header");
document.body.appendChild(headerElement);

const navElement = document.createElement("nav");
headerElement.appendChild(navElement);

const dropDownMenuBtn = document.createElement("button");
dropDownMenuBtn.textContent = "Dropdown Menu";
navElement.appendChild(dropDownMenuBtn);
