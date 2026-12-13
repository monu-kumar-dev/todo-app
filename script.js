const input = document.getElementById("input");
const addButton = document.querySelector(".button");
const taskList = document.querySelector(".task-list");

const createTask = (inputValue) => {
  const createDiv = document.createElement("div");
  createDiv.classList.add("task-item");

  const createInput = document.createElement("input");
  createInput.type = "checkbox";

  const createSpan = document.createElement("span");
  createSpan.innerText = inputValue;

  const createButton = document.createElement("button");
  createButton.innerText = "Delete";

  createDiv.append(createInput, createSpan, createButton);

  return createDiv;
};
