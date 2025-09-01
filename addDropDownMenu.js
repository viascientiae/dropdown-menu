export default function addDropDownMenu(parentElement, menuName, menuItems) {
  const dropDownMenuBtn = document.createElement("button");
  dropDownMenuBtn.textContent = menuName;

  parentElement.appendChild(dropDownMenuBtn);

  const dropDownMenu = document.createElement("ul");
  dropDownMenu.style.display = "none";
  dropDownMenu.style.listStyle = "none";
  menuItems.forEach(item => {
    const listItem = document.createElement("li");
    listItem.textContent = item;
    dropDownMenu.appendChild(listItem);
  });

  parentElement.appendChild(dropDownMenu);

  dropDownMenuBtn.addEventListener("click", function() {
    dropDownMenu.style.display = dropDownMenu.style.display === "none" ? "block" : "none";
  })
}