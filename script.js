const STORAGE_KEY = "taskflow-tasks-v1";

const taskForm = document.querySelector("#taskForm");
const taskInput = document.querySelector("#taskInput");
const priorityInput = document.querySelector("#priorityInput");
const taskList = document.querySelector("#taskList");
const emptyState = document.querySelector("#emptyState");
const clearCompletedButton = document.querySelector("#clearCompleted");
const navItems = document.querySelectorAll(".nav-item");

let tasks = loadTasks();
let currentFilter = "all";

function loadTasks() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function formatDate(dateString) {
  return new Intl.DateTimeFormat("en", { month: "short", day: "numeric" }).format(new Date(dateString));
}

function renderTasks() {
  const total = tasks.length;
  const completed = tasks.filter(task => task.completed).length;
  const active = total - completed;
  const progress = total ? Math.round((completed / total) * 100) : 0;

  document.querySelector("#allCount").textContent = total;
  document.querySelector("#activeCount").textContent = active;
  document.querySelector("#completedCount").textContent = completed;
  document.querySelector("#totalStat").textContent = total;
  document.querySelector("#activeStat").textContent = active;
  document.querySelector("#completedStat").textContent = completed;
  document.querySelector("#progressText").textContent = `${progress}%`;
  document.querySelector("#progressFill").style.width = `${progress}%`;
  document.querySelector("#progressCaption").textContent =
    total === 0 ? "Start with one small step." : progress === 100 ? "Everything is complete. Amazing!" : `${completed} of ${total} tasks completed`;

  const visibleTasks = tasks.filter(task => {
    if (currentFilter === "active") return !task.completed;
    if (currentFilter === "completed") return task.completed;
    return true;
  });

  taskList.replaceChildren();
  visibleTasks.forEach(task => taskList.appendChild(createTaskElement(task)));
  emptyState.classList.toggle("show", visibleTasks.length === 0);

  const labels = { all: "All tasks", active: "In progress", completed: "Completed" };
  document.querySelector("#pageTitle").innerHTML = `${labels[currentFilter]}<span class="title-dot">.</span>`;
  document.querySelector("#breadcrumbLabel").textContent = labels[currentFilter];
  document.querySelector("#listHeading").textContent = currentFilter === "all" ? "Your tasks" : labels[currentFilter];
  document.querySelector("#listSubheading").textContent = currentFilter === "completed" ? "A little progress is still progress." : "Keep your momentum going.";
}

function createTaskElement(task) {
  const row = document.createElement("article");
  row.className = `task-row${task.completed ? " done" : ""}`;

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.className = "task-check";
  checkbox.checked = task.completed;
  checkbox.setAttribute("aria-label", `Mark ${task.title} as ${task.completed ? "active" : "completed"}`);
  checkbox.addEventListener("change", () => {
    task.completed = checkbox.checked;
    saveTasks();
    renderTasks();
  });

  const copy = document.createElement("div");
  copy.className = "task-copy";

  const title = document.createElement("div");
  title.className = "task-title";
  title.textContent = task.title;

  const meta = document.createElement("div");
  meta.className = "task-meta";
  const priority = document.createElement("span");
  priority.className = `priority ${task.priority}`;
  priority.textContent = `${task.priority[0].toUpperCase()}${task.priority.slice(1)} priority`;
  const date = document.createElement("span");
  date.textContent = `Added ${formatDate(task.createdAt)}`;
  meta.append(priority, date);
  copy.append(title, meta);

  const remove = document.createElement("button");
  remove.className = "delete-button";
  remove.type = "button";
  remove.textContent = "×";
  remove.setAttribute("aria-label", `Delete ${task.title}`);
  remove.addEventListener("click", () => {
    tasks = tasks.filter(item => item.id !== task.id);
    saveTasks();
    renderTasks();
  });

  row.append(checkbox, copy, remove);
  return row;
}

taskForm.addEventListener("submit", event => {
  event.preventDefault();
  const title = taskInput.value.trim();
  if (!title) return;

  tasks.unshift({
    id: (crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`),
    title,
    priority: priorityInput.value,
    completed: false,
    createdAt: new Date().toISOString()
  });

  saveTasks();
  taskInput.value = "";
  priorityInput.value = "normal";
  taskInput.focus();
  renderTasks();
});

navItems.forEach(item => {
  item.addEventListener("click", () => {
    currentFilter = item.dataset.filter;
    navItems.forEach(nav => nav.classList.toggle("active", nav === item));
    renderTasks();
  });
});

clearCompletedButton.addEventListener("click", () => {
  tasks = tasks.filter(task => !task.completed);
  saveTasks();
  renderTasks();
});

document.querySelector("#todayLabel").textContent = new Intl.DateTimeFormat("en", {
  weekday: "short", month: "short", day: "numeric"
}).format(new Date());
document.querySelector("#year").textContent = new Date().getFullYear();

renderTasks();
