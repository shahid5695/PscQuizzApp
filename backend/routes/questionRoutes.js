const express = require("express");
const router = express.Router();
const Question = require("../models/Question");
const { protect, adminOnly } = require("../middleware/authMiddleware");

// -------------------- ADD QUESTION (Admin Only) --------------------
router.post("/add", protect, adminOnly, async (req, res) => {
  try {
    const { question, options, correctAnswer } = req.body;

    if (!question || !options || !correctAnswer)
      return res.status(400).json({ message: "All fields required" });

    const newQuestion = new Question({
      question,
      options,
      correctAnswer,
    });

    await newQuestion.save();
    res.status(201).json({ message: "Question added successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

// -------------------- GET ALL QUESTIONS (User) --------------------
router.get("/", protect, async (req, res) => {
  try {
    const questions = await Question.find();
    res.json(questions);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

// -------------------- GET RANDOM QUESTIONS (optional) --------------------
router.get("/random/:count", protect, async (req, res) => {
  try {
    const count = parseInt(req.params.count) || 5;
    const randomQuestions = await Question.aggregate([{ $sample: { size: count } }]);
    res.json(randomQuestions);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
