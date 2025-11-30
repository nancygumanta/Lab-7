const express = require("express");
const router = express.Router();

// Nested route example: /api/users/:id/todos
router.get("/:id/todos", (req, res) => {
  const userId = req.params.id;
  res.json({
    userId,
    todos: [
      { id: 1, task: "User-specific task A" },
      { id: 2, task: "User-specific task B" },
    ],
  });
});

module.exports = router;
