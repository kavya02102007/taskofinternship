const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const list = document.getElementById("task-list");
const message = document.getElementById("message");

let tasks = loadTasks();

function render() {
  list.innerHTML = "";
  tasks.forEach((task, index) => {
    const item = document.createElement("li");
    const text = document.createElement("span");
    text.textContent = task;

    const remove = document.createElement("button");
    remove.textContent = "Delete";
    remove.addEventListener("click", () => {
      tasks.splice(index, 1);
      saveTasks(tasks);
      render();
    });

    item.append(text, remove);
    list.append(item);
  });
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const value = input.value.trim();
  if (!value) {
    message.textContent = "Please type a task first.";
    return;
  }
  tasks.push(value);
  saveTasks(tasks);
  render();
  message.textContent = "";
  input.value = "";
  input.focus();
});

render();
