let tasks = [];

function addTask() {
  const input = document.getElementById("taskInput");
  const taskText = input.value.trim();

  if (taskText === "") {
    alert("Please enter a task!");
    return;
  }

  let task = {
    id: Date.now(),
    text: taskText,
    completed: false,
  };

  tasks.push(task);
  input.value = "";

  displayTasks();
}

function deleteTask(id) {
  for (let i = 0; i < tasks.length; i++) {
    if (tasks[i].id === id) {
      tasks.splice(i, 1);
      break;
    }
  }

  displayTasks();
}

function displayTasks() {
  const tasksList = document.getElementById("tasksList");
  const stats = document.getElementById("stats");

  if (tasks.length === 0) {
    tasksList.innerHTML =
      '<p class="empty-message">No tasks yet. Add one above!</p>';
    stats.innerHTML = "<p>Total Tasks: <strong>0</strong></p>";
    return;
  }

  let html = "";

  for (let i = 0; i < tasks.length; i++) {
    html += '<div class="task-item">';
    html += "<span>" + (i + 1) + ". " + tasks[i].text + "</span>";
    html +=
      '<button class="delete-btn" onclick="deleteTask(' +
      tasks[i].id +
      ')">Delete</button>';
    html += "</div>";
  }

  tasksList.innerHTML = html;

  stats.innerHTML = "<p>Total Tasks: <strong>" + tasks.length + "</strong></p>";
}
