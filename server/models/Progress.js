
const mongoose = require("mongoose");

const progressSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    courseId: {
      type: String,
      required: true,
    },

    semesterId: {
      type: String,
      required: true,
    },

    subjectId: {
      type: String,
      required: true,
    },

    unitId: {
      type: String,
      required: true,
    },

    lessonId: {
      type: String,
      required: true,
    },

    completed: {
      type: Boolean,
      default: false,
    },

    quizAttempts: {
      type: Number,
      default: 0,
    },

    quizScore: {
      type: Number,
      default: 0,
    },

    lastAccessed: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

progressSchema.index(
  {
    user: 1,
    courseId: 1,
    semesterId: 1,
    subjectId: 1,
    unitId: 1,
    lessonId: 1,
  },
  {
    unique: true,
  }
);

module.exports = mongoose.model("Progress", progressSchema);
