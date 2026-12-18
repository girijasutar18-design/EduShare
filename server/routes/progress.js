
const express = require("express");
const Progress = require("../models/Progress");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// SAVE OR UPDATE LESSON PROGRESS
router.post("/save", authMiddleware, async (req, res) => {
  try {
    const {
      courseId,
      semesterId,
      subjectId,
      unitId,
      lessonId,
      completed,
      quizScore,
    } = req.body;

    if (
      !courseId ||
      !semesterId ||
      !subjectId ||
      !unitId ||
      !lessonId
    ) {
      return res.status(400).json({
        message: "All lesson details are required.",
      });
    }

    if (
      quizScore !== undefined &&
      (!Number.isFinite(quizScore) || quizScore < 0 || quizScore > 100)
    ) {
      return res.status(400).json({
        message: "Quiz score must be between 0 and 100.",
      });
    }

    const progress = await Progress.findOneAndUpdate(
      {
        user: req.user.id,
        courseId,
        semesterId,
        subjectId,
        unitId,
        lessonId,
      },
      {
        $set: {
          completed: completed === true,
          lastAccessed: new Date(),
          ...(quizScore !== undefined && { quizScore }),
        },
        $inc: {
          quizAttempts: quizScore !== undefined ? 1 : 0,
        },
      },
      {
        new: true,
        upsert: true,
        runValidators: true,
        setDefaultsOnInsert: true,
      }
    );

    res.status(200).json({
      message: "Progress saved successfully!",
      progress,
    });
  } catch (error) {
    console.error("Save progress error:", error.message);

    res.status(500).json({
      message: "Unable to save progress.",
    });
  }
});

// GET ALL PROGRESS FOR LOGGED-IN STUDENT
router.get("/my-progress", authMiddleware, async (req, res) => {
  try {
    const progress = await Progress.find({
      user: req.user.id,
    }).sort({ lastAccessed: -1 });

    res.status(200).json({
      message: "Progress retrieved successfully!",
      progress,
    });
  } catch (error) {
    console.error("Get progress error:", error.message);

    res.status(500).json({
      message: "Unable to retrieve progress.",
    });
  }
});

module.exports = router;
