async function fetchTasks() {
  const res = await fetch("/tasks");
  const tasks = await res.json();

  const taskList = document.getElementById("taskList");
  const completedList = document.getElementById("completedList");
  taskList.innerHTML = "";
  completedList.innerHTML = "";

  tasks.forEach(task => {
    const div = document.createElement("div");
    div.className = "task" + (task.completed ? " completed" : "");
    div.innerHTML = `
      <span>${task.title} ${task.dueDate ? "⏰ " + new Date(task.dueDate).toLocaleString() : ""}</span>
      <div>
        <button onclick="toggleComplete(${task.id}, ${!task.completed})">
          ${task.completed ? "Undo" : "Done"}
        </button>
        <button onclick="deleteTask(${task.id})">❌</button>
      </div>
    `;
    if (task.completed) completedList.appendChild(div);
    else taskList.appendChild(div);
  });
}

async function addTask() {
  const title = document.getElementById("taskTitle").value;
  const dueDate = document.getElementById("taskDate").value;
  if (!title) return alert("Enter a task!");

  await fetch("/tasks", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, dueDate })
  });

  closeTaskModal();
  fetchTasks();
}

async function toggleComplete(id, completed) {
  await fetch(`/tasks/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ completed })
  });
  fetchTasks();
}

async function deleteTask(id) {
  await fetch(`/tasks/${id}`, { method: "DELETE" });
  fetchTasks();
}

function openTaskModal() {
  document.getElementById("taskModal").style.display = "flex";
}

function closeTaskModal() {
  document.getElementById("taskModal").style.display = "none";
  document.getElementById("taskTitle").value = "";
  document.getElementById("taskDate").value = "";
}

fetchTasks();
