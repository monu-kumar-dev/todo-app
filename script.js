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

  createInput.addEventListener("change", () => {
    completeTask(createInput, createSpan);
  });

  const createButton = document.createElement("button");
  createButton.innerText = "Delete";

  createDiv.append(createInput, createSpan, createButton);

  return createDiv;
};

const addTask = () => {
  const inputValue = input.value.trim();

  if (inputValue === "") {
    return;
  }

  const task = createTask(inputValue);
  taskList.appendChild(task);

  const deleteButton = task.querySelector("button");

  deleteButton.addEventListener("click", () => {
    deleteTask(task);
  });

  input.value = "";
};

const deleteTask = (createDiv) => {
  createDiv.remove();
};

const completeTask = (createInput, createSpan) => {
  if (createInput.checked) {
    createSpan.style.textDecoration = "line-through";
  } else {
    createSpan.style.textDecoration = "none";
  }
};

addButton.addEventListener("click", addTask);

input.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    addTask();
  }
});
