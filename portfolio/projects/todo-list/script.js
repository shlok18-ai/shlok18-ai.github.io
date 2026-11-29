const list = document.getElementById("list");
const input = document.getElementById("taskInput");

let tasks = [];
let filter = "all";

// Read saved tasks from the browser
try {
  tasks = JSON.parse(localStorage.getItem("tasks")) || [];
} catch (error) {
  tasks = [];
}

function save() {
  try {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  } catch (error) {
    console.log("Tasks could not be saved.");
  }
}

function showTasks() {
  list.innerHTML = "";

  tasks.forEach(function (task, index) {
    if (filter === "pending" && task.done) return;
    if (filter === "done" && !task.done) return;

    const li = document.createElement("li");
    if (task.done) li.className = "done";

    const check = document.createElement("input");
    check.type = "checkbox";
    check.checked = task.done;
    check.setAttribute("aria-label", "Mark complete");
    check.addEventListener("change", function () {
      task.done = check.checked;
      save();
      showTasks();
    });

    const text = document.createElement("span");
    text.textContent = task.text;   // textContent is safe for user input

    const remove = document.createElement("button");
    remove.textContent = "Delete";
    remove.addEventListener("click", function () {
      tasks.splice(index, 1);
      save();
      showTasks();
    });

    li.append(check, text, remove);
    list.appendChild(li);
  });

  const left = tasks.filter(function (task) { return !task.done; }).length;
  document.getElementById("count").textContent = "Pending tasks: " + left;
}

document.getElementById("form").addEventListener("submit", function (event) {
  event.preventDefault();
  const text = input.value.trim();
  if (text === "") return;
  tasks.push({ text: text, done: false });
  input.value = "";
  save();
  showTasks();
  if (filter !== "done") list.lastElementChild.classList.add("new");
});

document.querySelectorAll(".filters button").forEach(function (button) {
  button.addEventListener("click", function () {
    filter = button.dataset.filter;
    document.querySelector(".filters .active").classList.remove("active");
    button.classList.add("active");
    showTasks();
  });
});

showTasks();
