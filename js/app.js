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

const addTask = (taskText) => {
  tasks.push({
    id: Date.now(),
    text: taskText,
    completed: false,
  });
};

const renderTasks = () => {
  todoList.innerHTML = "";

  tasks.forEach((task) => {
    const li = document.createElement("li");
    li.textContent = task.text;

    const deleteBen = document.createElement("button");
    deleteBen.textContent = "Delete";
    deleteBen.onclick = () => {
      tasks = tasks.filter((t) => t.id !== task.id);
      renderTasks();
    };
    li.appendChild(deleteBen);
    todoList.appendChild(li);
  });
}; 
addBtn.addEventListener("click", (e) => {
  const value = inputValue.value.trim();
  if (!value) return alert("Please enter a task");

  addTask(value);
  inputValue.value = "";
  renderTasks();
});
