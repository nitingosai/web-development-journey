import { v4 as uuidv4 } from "https://jspm.dev/uuid";
import { dataKey, tasks } from "./data.js";

function controlModal(element, command) {
  command === "close" && element.classList.add("hide-modal");
  command === "open" && element.classList.remove("hide-modal");
}

function saveNewTask(data) {
  tasks.unshift({
    id: uuidv4(),
    name: data.get("task-name"),
    description: data.get("task-description") || "",
    priority: data.get("priority"),
    status: "Pending",
  });
}

function updateTask(index, data) {
  tasks[index].name = data.get("task-name");
  tasks[index].description = data.get("task-description");
  tasks[index].priority = data.get("priority");
}

function setTaskStatus(taskId) {
  const taskIndex = tasks.findIndex((task) => task.id === taskId);
  if (tasks[taskIndex].status === "Pending") {
    tasks[taskIndex].status = "Completed";
  } else {
    tasks[taskIndex].status = "Pending";
  }
  localStorage.setItem(dataKey, JSON.stringify(tasks));
}

function getTasksByStatus(status) {
  return tasks.filter((task) => {
    return task.status.toLowerCase() === status.toLowerCase();
  });
}

export {
  controlModal,
  setTaskStatus,
  getTasksByStatus,
  saveNewTask,
  updateTask,
};
