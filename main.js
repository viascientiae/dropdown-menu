import addDropDownMenu from "./addDropDownMenu.js";

const headerElement = document.createElement("header");
document.body.appendChild(headerElement);

const navElement = document.createElement("nav");
headerElement.appendChild(navElement);

addDropDownMenu(navElement, "Dropdown Menu", ["Hey!", "Wassup!", "Bye!"]);