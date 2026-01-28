const addBtn = document.getElementById("addBtn");
const dateTimeBox = document.getElementById("dateTimeBox");
const taskInput = document.getElementById("taskInput");
const dateInput = document.getElementById("dateInput");
const timeInput = document.getElementById("timeInput");
const taskList = document.getElementById("taskList");

addBtn.onclick = () => {
  if (taskInput.value.trim() === "") return;
  dateTimeBox.classList.remove("hidden");
};

function saveTask() {
  if (!dateInput.value || !timeInput.value) {
    alert("Please select date and time");
    return;
  }

  const task = document.createElement("div");
  task.className = "task";

  const top = document.createElement("div");
  top.className = "task-top";

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";

  const text = document.createElement("span");
  text.className = "task-text";
  text.textContent = taskInput.value;

  checkbox.onchange = () => {
    text.classList.toggle("completed");
  };

  top.appendChild(checkbox);
  top.appendChild(text);

  const meta = document.createElement("div");
  meta.className = "task-meta";
  meta.textContent = `📅 ${dateInput.value} ⏰ ${timeInput.value}`;

  task.appendChild(top);
  task.appendChild(meta);
  taskList.appendChild(task);

  taskInput.value = "";
  dateInput.value = "";
  timeInput.value = "";
  dateTimeBox.classList.add("hidden");
}
