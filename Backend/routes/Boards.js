const express = require("express");
const Board = require("../models/BoardModel");
const router = express.Router();
// const Board = require("../models/Board");

// =======================
// 🔐 Middleware for role check
// =======================
const verifyAdmin = (req, res, next) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({ message: "Access denied. Admins only." });
  }
  next();
};

// =======================
// 🧱 ADMIN ROUTES
// =======================

// ✅ Create a new board
router.post("/create", verifyAdmin, async (req, res) => {
  try {
    const { name, description, settings } = req.body;
    const newBoard = new Board({
      name,
      description,
      admin: req.user._id,
      settings
    });
    await newBoard.save();
    res.status(201).json({ message: "Board created successfully", board: newBoard });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ✅ Get all boards created by admin
router.get("/admin-boards", verifyAdmin, async (req, res) => {
  try {
    const boards = await Board.find({ admin: req.user._id })
      .populate("admin", "userName email")
      .populate("members.user", "userName email");
    res.status(200).json(boards);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ✅ Invite member to a board
router.post("/:boardId/invite", verifyAdmin, async (req, res) => {
  try {
    const { userId, role } = req.body;
    const board = await Board.findById(req.params.boardId);
    if (!board) return res.status(404).json({ message: "Board not found" });

    board.members.push({ user: userId, role });
    await board.save();

    res.status(200).json({ message: "Member invited successfully", board });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ✅ Remove a member
router.delete("/:boardId/members/:userId", verifyAdmin, async (req, res) => {
  try {
    const board = await Board.findById(req.params.boardId);
    if (!board) return res.status(404).json({ message: "Board not found" });

    board.members = board.members.filter(
      (m) => m.user.toString() !== req.params.userId
    );
    await board.save();

    res.status(200).json({ message: "Member removed", board });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ✅ Delete a board
router.delete("/:boardId", verifyAdmin, async (req, res) => {
  try {
    await Board.findByIdAndDelete(req.params.boardId);
    res.status(200).json({ message: "Board deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// =======================
// 👥 USER ROUTES
// =======================

// ✅ Get boards the user is a member of
router.get("/my-boards", async (req, res) => {
  try {
    const boards = await Board.find({ "members.user": req.user._id })
      .populate("admin", "userName email")
      .populate("members.user", "userName email");
    res.status(200).json(boards);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ✅ Get single board details
router.get("/:boardId", async (req, res) => {
  try {
    const board = await Board.findById(req.params.boardId)
      .populate("admin", "userName email")
      .populate("members.user", "userName email");
    if (!board) return res.status(404).json({ message: "Board not found" });

    // Check membership or admin access
    if (
      board.admin.toString() !== req.user._id.toString() &&
      !board.members.some((m) => m.user.toString() === req.user._id.toString())
    ) {
      return res.status(403).json({ message: "Access denied" });
    }

    res.status(200).json(board);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ✅ Add new task (Admin or Member)
router.post("/:boardId/tasks", async (req, res) => {
  try {
    const { title, description, status, priority, dueDate } = req.body;
    const board = await Board.findById(req.params.boardId);
    if (!board) return res.status(404).json({ message: "Board not found" });

    // Check permission
    const isMember =
      board.admin.toString() === req.user._id.toString() ||
      board.members.some((m) => m.user.toString() === req.user._id.toString());
    if (!isMember) return res.status(403).json({ message: "Access denied" });

    const newTask = {
      title,
      description,
      status,
      priority,
      createdBy: req.user._id,
      dueDate
    };

    board.tasks.push(newTask);
    await board.save();

    res.status(201).json({ message: "Task added successfully", board });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ✅ Update task status or details
router.patch("/:boardId/tasks/:taskId", async (req, res) => {
  try {
    const board = await Board.findById(req.params.boardId);
    if (!board) return res.status(404).json({ message: "Board not found" });

    const task = board.tasks.id(req.params.taskId);
    if (!task) return res.status(404).json({ message: "Task not found" });

    Object.assign(task, req.body);
    task.updatedAt = Date.now();

    await board.save();
    res.status(200).json({ message: "Task updated", task });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ✅ Delete a task
router.delete("/:boardId/tasks/:taskId", async (req, res) => {
  try {
    const board = await Board.findById(req.params.boardId);
    if (!board) return res.status(404).json({ message: "Board not found" });

    board.tasks = board.tasks.filter(
      (task) => task._id.toString() !== req.params.taskId
    );

    await board.save();
    res.status(200).json({ message: "Task deleted successfully", board });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
