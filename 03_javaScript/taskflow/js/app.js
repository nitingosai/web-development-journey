import { dataKey, tasks } from "./data.js";
import {
  controlModal,
  setTaskStatus,
  getTasksByStatus,
  saveNewTask,
  updateTask,
} from "./ui.js";

const dataFromLocalStorage = JSON.parse(localStorage.getItem(dataKey));
if (dataFromLocalStorage) {
  tasks.push(...dataFromLocalStorage);
}
let taskIndex = null;
let isUpdating = false;
let activeFilterTab = "";
let search = "";
let sortingBy = "";
const modalEl = document.getElementById("modal-el");
const form = document.getElementById("create-task-form");
const searchInput = document.getElementById("search-input");

render();
document.addEventListener("click", findInteractionOnClick);
searchInput.addEventListener("input", searchTasks);
document.addEventListener("change", findInteractionOnChange);

function findInteractionOnClick(e) {
  if (e.target.closest(`button[name="create-task-btn"]`)) {
    form.reset();
    controlModal(modalEl, "open");
  } else if (e.target.closest("#cancel-modal-btn")) {
    controlModal(modalEl, "close");
    isUpdating = false
  } else if (e.target.closest("#submit-task-btn")) {
    handleSubmitEvent(e, form, isUpdating);
    render();
  } else if (e.target.dataset.filter) {
    setTabActive(e.target.dataset.filter);
    render();
  } else if (e.target.closest(`[name = "task-operations"]`)) {
    handleTaskOperations(e.target.parentElement.dataset);
  }
}

function handleSubmitEvent(e) {
  e.preventDefault();
  if (form.reportValidity()) {
    const formData = new FormData(form);
    if (!formData.get("task-name").trim()) return;

    if (isUpdating) {
      updateTask(taskIndex, formData);
      isUpdating = false;
    } else {
      saveNewTask(formData);
    }
    localStorage.setItem(dataKey, JSON.stringify(tasks));
    form.reset();
    controlModal(modalEl, "close");
  }
}

function setTabActive(action) {
  activeFilterTab = action;
  document
    .getElementsByClassName("tab-active")[0]
    .classList.remove("tab-active");
  document
    .querySelector(`button[data-filter="${action}"]`)
    .classList.add("tab-active");
}

function handleTaskOperations(dataset) {
  if (dataset.trash) {
    taskIndex = tasks.findIndex((task) => task.id === dataset.trash);
    tasks.splice(taskIndex, 1);
    localStorage.setItem(dataKey, JSON.stringify(tasks));
    render();
  } else if (dataset.edit) {
    taskIndex = tasks.findIndex((task) => task.id === dataset.edit);
    document.querySelector("#task-name-input").value = tasks[taskIndex].name;
    document.querySelector("#description-box").value =
      tasks[taskIndex].description;
    document.querySelector("#set-priority-list").value =
      tasks[taskIndex].priority;
    controlModal(modalEl, "open");
    isUpdating = true;
  }
}

function findInteractionOnChange(e) {
  if (e.target.dataset.sort) {
    sortingBy = e.target.value;
  } else if (e.target.dataset.check) {
    setTaskStatus(e.target.dataset.check);
  }
  render();
}

function sortTasksByPriority(tasks) {
  const tasksByHighPriority = tasks.filter((task) => task.priority === "High");
  const tasksByMediumPriority = tasks.filter(
    (task) => task.priority === "Medium",
  );
  const tasksByLowPriority = tasks.filter((task) => task.priority === "Low");
  const tasksByPriority = [
    ...tasksByHighPriority,
    ...tasksByMediumPriority,
    ...tasksByLowPriority,
  ];

  return tasksByPriority;
}

function searchTasks() {
  search = searchInput.value;
  render();
}

function getTasksForRender() {
  let filteredTasks = [];
  switch (activeFilterTab) {
    case "pending":
      filteredTasks = tasks.filter((task) => task.status === "Pending");
      break;
    case "completed":
      filteredTasks = tasks.filter((task) => task.status === "Completed");
      break;
    case "high":
      filteredTasks = tasks.filter((task) => task.priority === "High");
      break;
    default:
      filteredTasks = [...tasks];
  }

  if (search) {
    filteredTasks = filteredTasks.filter((task) =>
      task.name
        .toLowerCase()
        .includes(search.toLowerCase().replaceAll(" ", "")),
    );
  }

  if (sortingBy === "priority") {
    filteredTasks = sortTasksByPriority(filteredTasks);
  } else if (sortingBy === "old") {
    filteredTasks.reverse();
  }

  return filteredTasks;
}

function getTaskHtml(taskArr) {
  let taskHtml = "";
  taskArr.forEach((task) => {
    const tagColorClass =
      task.priority === "Low"
        ? "tag-low-priority"
        : task.priority === "Medium"
          ? "tag-md-priority"
          : task.priority === "High"
            ? "tag-high-priority"
            : "";

    taskHtml += `
    <li id="${task.id}" class="task-card border flex gap">
      <label class="opt-container">
        <input 
          type="checkbox" name="task-check"
          aria-label="Mark task as completed" 
          ${task.status === "Completed" ? "checked" : ""}
          data-check="${task.id}" 
          id="check${task.id}" 
        />
        <span class="checkmark border"></span>
      </label>
      <div class="task-body flex-1 flex sb">
        <div>
          <div class="flex gap">
            <span id="title${task.id}" class="second-txt">${task.name}</span>
            <span class="tag ${tagColorClass}">• ${task.priority}</span>
          </div>
          <p class="txt-muted-lg">${task.description}</p>
          <span class="mt-sm tag">${task.status}</span>
        </div>
        <div class="flex gap">
          <button 
            name="task-operations" 
            data-edit="${task.id}" 
            class="cta-btn btn-icon" 
            aria-label="Edit task ${task.name}"
          >
            <i class="fa-solid fa-pencil"></i>
          </button>
          <button 
            name="task-operations" 
            data-trash="${task.id}" 
            class="cta-btn btn-icon" 
            aria-label="Delete task ${task.name}"
          >
            <i class="fa-solid fa-trash-can"></i>
          </button>
        </div>
      </div>
    </li>
    `;
  });

  return taskHtml;
}

function renderTaskIsChecked(taskArr) {
  taskArr.forEach((task) => {
    if (task.status === "Completed") {
      document.getElementById(task.id).classList.add("task-checked");
      document.getElementById(`title${task.id}`).style.textDecoration =
        "line-through";
    }
  });
}

function render() {
  const tasksForRender = getTasksForRender();
  const containerEl = document.getElementById("container-el");
  const emptyUiEl = document.getElementById("empty-ui-el");
  const tasksHtml = getTaskHtml(tasksForRender);

  /* Task Cards */
  if (tasksHtml.length != 0) {
    emptyUiEl.innerHTML = "";
    emptyUiEl.classList.remove("empty-state-ui");
    containerEl.innerHTML = tasksHtml;
    renderTaskIsChecked(tasksForRender);
  } else {
    containerEl.innerHTML = "";
    emptyUiEl.innerHTML = `
    <i class="fa-regular fa-pen-to-square"></i>
    <span class="mt-sm txt-regular block">No matching tasks</span>
    <p class="txt-muted-sm">Try another filter or search term.</p>
    <button name="create-task-btn" class="mt-sm cta-btn btn-light">Add a task</button>
    `;
    emptyUiEl.classList.add("empty-state-ui");
  }
  document.getElementById("task-counter-el").innerText = tasksForRender.length;

  /* Dashboard */
  document.getElementById("total-tasks-counter").innerText = tasks.length;
  document.getElementById("pending-tasks-counter").innerText =
    getTasksByStatus("pending").length;
  document.getElementById("completed-tasks-counter").innerText =
    getTasksByStatus("completed").length;
}
