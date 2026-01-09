console.log("JS file loaded");
const form = document.querySelector(".task-manager form");
const input = form.querySelector("input");
const taskList = document.querySelector(".task-list");

let tasks = [];
function renderTasks() {
  taskList.innerHTML = "";
  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    const span = document.createElement("span");
    span.textContent = task;

    const button = document.createElement("button");
    button.textContent = "Supprimer";
    button.addEventListener("click", () => {
      removeTask(index);
    });

    li.appendChild(span);
    li.appendChild(button);
    taskList.appendChild(li);
  });
}

function addTask(task) {
  if (task.trim() === "") return;
  tasks.push(task);
  saveTasks();
  renderTasks();
}

function removeTask(index) {
  tasks.splice(index, 1);
  saveTasks();
  renderTasks();
}
form.addEventListener("submit", (e) => {
  e.preventDefault();
  addTask(input.value);
  input.value = "";
});
function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}
function loadTasks() {
  const saved = localStorage.getItem("tasks");
  if (saved) {
    tasks = JSON.parse(saved);
    renderTasks();
  }
}
loadTasks();
