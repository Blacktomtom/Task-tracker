const h2 = document.getElementById("heading");
const textArea = document.getElementById("note");
const addButton = document.getElementById("add");
const Task = document.getElementById("output");

addButton.addEventListener("click", function (event) {
  const userInput = textArea.value;
  if (textArea.value !== "") {
    const item = document.createElement("div");
    const newH4 = document.createElement("h4");
    const newSpan = document.createElement("span");
    newH4.innerText = userInput;

    Task.append(item);
    Task.append(newH4);
    Task.append(newSpan);
    item.append(newH4);
    item.append(newSpan);
    newH4.appendChild(newSpan);

    item.classList.add("container");
    newH4.classList.add("h4");

    const deleteButton = document.createElement("button");
    deleteButton.innerText = "Delete";
    newSpan.appendChild(deleteButton);
    deleteButton.classList.add("delete-btn");

    deleteButton.addEventListener("click", function (e) {
      newH4.remove();
    });
  }

  textArea.value = "";
});
