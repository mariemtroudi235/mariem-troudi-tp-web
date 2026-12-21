// Elements from the page
const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const list = document.getElementById("task-list");
const errorText = document.getElementById("error");
const counter = document.getElementById("counter");
const emptyText = document.getElementById("empty");
const clearButton = document.getElementById("clear");
const filterButtons = document.querySelectorAll(".filter");

// Load saved tasks (or start with an empty list)
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

// Save the tasks, then redraw the page
function update() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
  render();
}

// Show the tasks that match the selected filter
function render() {
  list.innerHTML = "";

  const visible = tasks.filter(function (task) {
    if (currentFilter === "active") return !task.done;
    if (currentFilter === "completed") return task.done;
    return true;
  });

  visible.forEach(function (task) {
    const item = document.createElement("li");
    if (task.done) item.classList.add("done");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.id = "task-" + task.id;
    checkbox.checked = task.done;
    checkbox.addEventListener("change", function () {
      task.done = checkbox.checked;
      update();
    });

    const label = document.createElement("label");
    label.htmlFor = checkbox.id;
    label.textContent = task.text; // textContent is safe: text is never read as HTML

    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "delete";
    remove.textContent = "Delete";
    remove.addEventListener("click", function () {
      tasks = tasks.filter(function (t) { return t.id !== task.id; });
      update();
    });

    item.append(checkbox, label, remove);
    list.appendChild(item);
  });

  const remaining = tasks.filter(function (t) { return !t.done; }).length;
  counter.textContent = remaining + (remaining === 1 ? " task" : " tasks") + " remaining";
  emptyText.textContent = visible.length === 0 ? "No tasks to show." : "";
  clearButton.disabled = remaining === tasks.length; // nothing completed
}

// Add a new task
form.addEventListener("submit", function (event) {
  event.preventDefault();
  const text = input.value.trim();

  if (text === "") {
    errorText.textContent = "Please write a task first.";
    return;
  }

  errorText.textContent = "";
  tasks.push({ id: Date.now(), text: text, done: false });
  input.value = "";
  update();
});

// Change the filter
filterButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    filterButtons.forEach(function (b) { b.classList.remove("active"); });
    button.classList.add("active");
    currentFilter = button.dataset.filter;
    render();
  });
});

// Remove all completed tasks
clearButton.addEventListener("click", function () {
  tasks = tasks.filter(function (t) { return !t.done; });
  update();
});

render();
