"use strict";

/* Task Board — Workora Task 4
   Add / edit / complete / delete tasks, All–Active–Done filters,
   persisted in localStorage. Vanilla JavaScript, no dependencies. */

const STORAGE_KEY = "taskboard.tasks.v1";

const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const formError = document.getElementById("form-error");
const list = document.getElementById("task-list");
const emptyState = document.getElementById("empty-state");
const stats = document.getElementById("stats");
const clearDoneBtn = document.getElementById("clear-done");
const filterButtons = document.querySelectorAll(".filter-btn");
const template = document.getElementById("task-template");

let filter = "all";
let tasks = loadTasks();

function loadTasks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return seedTasks();
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return seedTasks();
    return parsed.filter(
      (t) => t && typeof t.id === "string" && typeof t.text === "string"
    ).map((t) => ({ id: t.id, text: t.text, done: Boolean(t.done) }));
  } catch {
    return seedTasks();
  }
}

function seedTasks() {
  return [
    { id: makeId(), text: "Finish Make Academy Day 1", done: false },
    { id: makeId(), text: "Paste the LinkedIn polish pack", done: false },
    { id: makeId(), text: "Submit Workora Task 4", done: false },
  ];
}

function makeId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

function saveTasks() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch {
    /* storage full or blocked — board still works for this session */
  }
}

function visibleTasks() {
  if (filter === "active") return tasks.filter((t) => !t.done);
  if (filter === "done") return tasks.filter((t) => t.done);
  return tasks;
}

function render() {
  list.textContent = "";
  const visible = visibleTasks();

  for (const task of visible) {
    const node = template.content.firstElementChild.cloneNode(true);
    node.dataset.id = task.id;
    node.classList.toggle("is-done", task.done);

    const toggle = node.querySelector(".task-toggle");
    toggle.checked = task.done;
    toggle.setAttribute(
      "aria-label",
      task.done ? `Mark "${task.text}" as not done` : `Mark "${task.text}" as done`
    );
    toggle.addEventListener("change", () => toggleTask(task.id));

    node.querySelector(".task-text").textContent = task.text;
    node.querySelector(".edit-btn").addEventListener("click", () =>
      startEdit(node, task)
    );
    node.querySelector(".delete-btn").addEventListener("click", () =>
      deleteTask(task.id)
    );

    list.appendChild(node);
  }

  const doneCount = tasks.filter((t) => t.done).length;
  stats.textContent =
    tasks.length === 0
      ? "No tasks yet — add your first one above."
      : `${tasks.length - doneCount} active · ${doneCount} done · ${tasks.length} total`;

  clearDoneBtn.disabled = doneCount === 0;

  if (visible.length === 0) {
    emptyState.hidden = false;
    emptyState.textContent =
      filter === "done"
        ? "Nothing completed yet. Tick a task off and it will show up here."
        : filter === "active"
          ? "All caught up — no active tasks. 🎉"
          : "Your board is empty. Add a task to get started.";
  } else {
    emptyState.hidden = true;
  }
}

function addTask(text) {
  tasks.unshift({ id: makeId(), text, done: false });
  saveTasks();
  render();
}

function toggleTask(id) {
  const task = tasks.find((t) => t.id === id);
  if (!task) return;
  task.done = !task.done;
  saveTasks();
  render();
}

function deleteTask(id) {
  tasks = tasks.filter((t) => t.id !== id);
  saveTasks();
  render();
}

function startEdit(node, task) {
  const textEl = node.querySelector(".task-text");
  const actions = node.querySelector(".task-actions");

  const editInput = document.createElement("input");
  editInput.type = "text";
  editInput.className = "task-edit-input";
  editInput.value = task.text;
  editInput.maxLength = 140;
  editInput.setAttribute("aria-label", "Edit task text");

  const saveBtn = document.createElement("button");
  saveBtn.type = "button";
  saveBtn.className = "btn btn-small btn-primary";
  saveBtn.textContent = "Save";

  const cancelBtn = document.createElement("button");
  cancelBtn.type = "button";
  cancelBtn.className = "btn btn-small";
  cancelBtn.textContent = "Cancel";

  textEl.replaceWith(editInput);
  actions.replaceChildren(saveBtn, cancelBtn);
  editInput.focus();
  editInput.select();

  function commit() {
    const next = editInput.value.trim();
    if (next) {
      task.text = next;
      saveTasks();
    }
    render();
  }

  saveBtn.addEventListener("click", commit);
  cancelBtn.addEventListener("click", render);
  editInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") commit();
    if (event.key === "Escape") render();
  });
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) {
    formError.textContent = "Type a task first — it can't be empty.";
    formError.hidden = false;
    input.focus();
    return;
  }
  formError.hidden = true;
  addTask(text);
  input.value = "";
  input.focus();
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filter = button.dataset.filter;
    filterButtons.forEach((b) => {
      const active = b === button;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-pressed", String(active));
    });
    render();
  });
});

clearDoneBtn.addEventListener("click", () => {
  tasks = tasks.filter((t) => !t.done);
  saveTasks();
  render();
});

render();
