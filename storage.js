// Save/load helper using the browser's localStorage
const KEY = "tasks";

function loadTasks() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    return Array.isArray(saved) ? saved : [];
  } catch (error) {
    return [];
  }
}

function saveTasks(tasks) {
  localStorage.setItem(KEY, JSON.stringify(tasks));
}
