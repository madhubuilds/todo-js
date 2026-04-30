// 1. Get DOM elements
// 2. Store tasks in an array
// 3. Add task function
// 4. Render tasks function
// 5. Delete task function

// input value
const inputValue = document.querySelector(".input-value");
// Add button
const addBtn = document.querySelector(".add-btn");
// Task list container
const todoList = document.querySelector(".todo-list");
// Tasks array
let tasks = [];

const addTask = (task) => {
  tasks.push(task);
  console.log(tasks);
};

const renderTasks = () => {
  const newTask = document.createElement("li");
  todoList.appendChild(newTask);
  newTask.textContent = inputValue.value;
  inputValue.value = "";
  deleteTask(newTask);
};
const deleteTask = (taskElement) => {
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  taskElement.appendChild(deleteBtn);
  deleteBtn.onclick = () => {
    todoList.removeChild(taskElement);
  };
};

addBtn.addEventListener("click", (e) => {
  e.preventDefault();
  addTask(inputValue.value);
  renderTasks();
});
