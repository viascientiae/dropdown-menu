const headerElement = document.createElement("header");
document.body.appendChild(headerElement);

const navElement = document.createElement("nav");
headerElement.appendChild(navElement);

const dropDownMenuBtn = document.createElement("button");
dropDownMenuBtn.textContent = "Dropdown Menu";
navElement.appendChild(dropDownMenuBtn);

const dropDownMenu = document.createElement("ul");

const dropDownMenuItems = ["Option 1", "Option 2", "Option 3"];
dropDownMenuItems.forEach(item => {
    const listItem = document.createElement("li");
    listItem.textContent = item;
    dropDownMenu.appendChild(listItem); 
})

navElement.appendChild(dropDownMenu);

dropDownMenuBtn.addEventListener("click", function() {
    dropDownMenu.style.display = dropDownMenu.style.display === "none" ? "block" : "none";
})
