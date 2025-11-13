const express = require("express");
const router = express.Router();
const Todo = require("../models/todo");

router.get("/", async (req, res) => {
  try {
    const todos = await Todo.getAll();
    res.json(todos);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/:id", async (req,res) => {
  try {
    const {id} = req.params;
    const todos =  await Todo.getById(id);
    res.json(todos);
  } catch (err) {
    res.status(500).json({ error: err.message });
  } 
});

router.post("/", async (req, res) => {
  try {
    const { title, description, status } = req.body;
    const newTodo = await Todo.create(title, description, status);
    res.json(newTodo);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { completed } = req.body;
    await Todo.update(id, completed);
    res.json({ message: "Todo updated successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    await Todo.delete(id);
    res.json({ message: "Todo deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
