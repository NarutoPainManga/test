const STORAGE_KEY = "codex-task-tracker";

const form = document.querySelector("#task-form");
const input = document.querySelector("#task-input");
const priorityInput = document.querySelector("#priority-input");
const dueDateInput = document.querySelector("#due-date-input");
const taskList = document.querySelector("#task-list");
const taskCount = document.querySelector("#task-count");
const taskMessage = document.querySelector("#task-message");
const clearCompletedButton = document.querySelector("#clear-completed");
const filterButtons = document.querySelectorAll(".filter");
const taskTemplate = document.querySelector("#task-template");

let tasks = loadTasks();
let currentFilter = "all";

render();

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const title = input.value.trim();
  if (!title) {
    return;
  }

  tasks.unshift({
    id: crypto.randomUUID(),
    title,
    priority: priorityInput.value,
    dueDate: dueDateInput.value || "",
    completed: false,
  });

  input.value = "";
  priorityInput.value = "medium";
  dueDateInput.value = "";
  saveTasks();
  render();
  input.focus();
});

clearCompletedButton.addEventListener("click", () => {
  tasks = tasks.filter((task) => !task.completed);
  saveTasks();
  render();
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    currentFilter = button.dataset.filter;

    filterButtons.forEach((candidate) => {
      candidate.classList.toggle("is-active", candidate === button);
    });

    render();
  });
});

function loadTasks() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function render() {
  taskList.innerHTML = "";

  const filteredTasks = tasks.filter((task) => {
    if (currentFilter === "active") {
      return !task.completed;
    }

    if (currentFilter === "completed") {
      return task.completed;
    }

    return true;
  });

  filteredTasks.forEach((task) => {
    const node = taskTemplate.content.firstElementChild.cloneNode(true);
    const checkbox = node.querySelector(".task-checkbox");
    const text = node.querySelector(".task-text");
    const priority = node.querySelector(".task-priority");
    const dueDate = node.querySelector(".task-due-date");
    const deleteButton = node.querySelector(".delete-button");

    checkbox.checked = task.completed;
    text.textContent = task.title;
    priority.textContent = formatPriority(task.priority);
    priority.dataset.priority = task.priority ?? "medium";
    renderDueDate(task, dueDate);
    node.classList.toggle("is-complete", task.completed);

    checkbox.addEventListener("change", () => {
      task.completed = checkbox.checked;
      saveTasks();
      render();
    });

    deleteButton.addEventListener("click", () => {
      tasks = tasks.filter((item) => item.id !== task.id);
      saveTasks();
      render();
    });

    taskList.append(node);
  });

  if (filteredTasks.length === 0) {
    const emptyState = document.createElement("li");
    emptyState.className = "empty-state";

    if (tasks.length === 0) {
      emptyState.textContent = "No tasks yet. Add one to get started.";
    } else {
      emptyState.textContent = `No ${currentFilter} tasks right now.`;
    }

    taskList.append(emptyState);
  }

  const remaining = tasks.filter((task) => !task.completed).length;
  taskCount.textContent = `${remaining} task${remaining === 1 ? "" : "s"} left`;

  if (tasks.length === 0) {
    taskMessage.textContent = "Start by adding your first task.";
  } else if (remaining === 0) {
    taskMessage.textContent = "Everything is complete. Nice work.";
  } else {
    taskMessage.textContent = "Pick a task and keep the momentum going.";
  }
}

function formatPriority(value) {
  const normalized = value ?? "medium";
  return `${normalized.charAt(0).toUpperCase()}${normalized.slice(1)}`;
}

function renderDueDate(task, node) {
  if (!task.dueDate) {
    node.hidden = true;
    node.textContent = "";
    node.classList.remove("is-overdue");
    return;
  }

  node.hidden = false;
  node.textContent = `Due ${formatDueDate(task.dueDate)}`;
  node.classList.toggle("is-overdue", isOverdue(task));
}

function formatDueDate(value) {
  const date = new Date(`${value}T00:00:00`);
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
}

function isOverdue(task) {
  if (!task.dueDate || task.completed) {
    return false;
  }

  const today = new Date();
  const localToday = new Date(
    today.getFullYear(),
    today.getMonth(),
    today.getDate()
  );
  const due = new Date(`${task.dueDate}T00:00:00`);
  return due < localToday;
}
