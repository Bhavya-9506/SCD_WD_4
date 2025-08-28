const express = require("express");
const bodyParser = require("body-parser");
const path = require("path");

const app = express();
const PORT = 3000;

let tasks = [];

app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, "public")));

app.get("/tasks", (req, res) => res.json(tasks));

app.post("/tasks", (req, res) => {
  const { title, dueDate } = req.body;
  const task = { id: Date.now(), title, dueDate, completed: false };
  tasks.push(task);
  res.json(task);
});

app.put("/tasks/:id", (req, res) => {
  const { id } = req.params;
  const { completed } = req.body;
  tasks = tasks.map(t => (t.id == id ? { ...t, completed } : t));
  res.json({ success: true });
});

app.delete("/tasks/:id", (req, res) => {
  const { id } = req.params;
  tasks = tasks.filter(t => t.id != id);
  res.json({ success: true });
});

app.listen(PORT, () =>
  console.log(`🚀 Server running at http://localhost:${PORT}`)
);
