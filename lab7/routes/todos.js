const express = require("express");
const router = express.Router();

let todos = [
  { id: 1, task: "Learn Middleware", completed: false },
  { id: 2, task: "Understand Routing", completed: false },
];

// GET all todos
router.get("/", (req, res) => {
  res.json(todos);
});

// GET a specific todo (dynamic route)
router.get("/:id", (req, res, next) => {
  const todo = todos.find((t) => t.id === parseInt(req.params.id));
  if (!todo) return next({ status: 404, message: "To-Do not found" });
  res.json(todo);
});

// POST a new todo
router.post("/", (req, res, next) => {
  const { task } = req.body;
  if (!task) return next({ status: 400, message: "Task is required" });
  const newTodo = { id: todos.length + 1, task, completed: false };
  todos.push(newTodo);
  res.status(201).json(newTodo);
});

// PUT to update a todo
router.put("/:id", (req, res, next) => {
  const todo = todos.find((t) => t.id === parseInt(req.params.id));
  if (!todo) return next({ status: 404, message: "To-Do not found" });
  const { task, completed } = req.body;
  if (task) todo.task = task;
  if (typeof completed === "boolean") todo.completed = completed;
  res.json(todo);
});

// DELETE a todo
router.delete("/:id", (req, res, next) => {
  const index = todos.findIndex((t) => t.id === parseInt(req.params.id));
  if (index === -1) return next({ status: 404, message: "To-Do not found" });
  todos.splice(index, 1);
  res.json({ message: "To-Do deleted successfully" });
});

// Nested route example
router.get("/:id/comments", (req, res) => {
  res.json({
    todoId: req.params.id,
    comments: ["Well done!", "Needs improvement."],
  });
});

module.exports = router;
