
import { Link, useParams } from "react-router-dom";
import { useState } from "react";
import API from "../api/axios";

const lessons = {
  1: {
    title: "Introduction to the Topic",
    duration: "15 minutes",
    introduction:
      "Welcome to this lesson! This session introduces the topic and helps you understand its basic concepts.",
    sections: [
      {
        heading: "1. Understanding the Basics",
        content:
          "Every subject has fundamental concepts that form the foundation for advanced learning. Understanding these basics makes it easier to explore more complex topics.",
      },
      {
        heading: "2. Importance of the Topic",
        content:
          "Learning the fundamentals helps students develop knowledge, improve problem-solving abilities and connect theoretical concepts with practical applications.",
      },
      {
        heading: "3. Getting Started",
        content:
          "Begin by understanding the key terms, reading the introductory material and identifying the main ideas covered in this topic.",
      },
    ],
  },

  2: {
    title: "Important Concepts",
    duration: "20 minutes",
    introduction:
      "This lesson focuses on the important concepts and principles related to the selected topic.",
    sections: [
      {
        heading: "1. Key Concepts",
        content:
          "Identify the important terms, definitions and principles. These concepts help you understand the subject in a structured way.",
      },
      {
        heading: "2. Understanding Relationships",
        content:
          "Different concepts are often connected. Understanding these relationships helps you develop a clearer understanding of the topic.",
      },
      {
        heading: "3. Practical Examples",
        content:
          "Use simple examples to connect theoretical knowledge with real-world situations and improve your understanding.",
      },
    ],
  },

  3: {
    title: "Detailed Explanation and Examples",
    duration: "25 minutes",
    introduction:
      "Explore the topic in greater detail through explanations and examples.",
    sections: [
      {
        heading: "1. Detailed Explanation",
        content:
          "Study each concept carefully and understand how different parts of the topic work together.",
      },
      {
        heading: "2. Examples",
        content:
          "Examples make difficult concepts easier to understand. Try to identify how the concepts are used in different situations.",
      },
      {
        heading: "3. Applying Knowledge",
        content:
          "Apply what you have learned by solving problems and practising relevant activities.",
      },
    ],
  },

  4: {
    title: "Practice and Application",
    duration: "20 minutes",
    introduction:
      "Use this lesson to practise the concepts you have learned and apply your knowledge.",
    sections: [
      {
        heading: "1. Practice Activities",
        content:
          "Complete exercises related to the topic. Practice helps strengthen your understanding and identify areas that need improvement.",
      },
      {
        heading: "2. Problem Solving",
        content:
          "Try solving questions independently before checking the answers. This develops confidence and analytical thinking.",
      },
      {
        heading: "3. Review Your Learning",
        content:
          "Review incorrect answers and revisit concepts that you find difficult.",
      },
    ],
  },

  5: {
    title: "Revision and Assessment",
    duration: "15 minutes",
    introduction:
      "This final lesson helps you revise the important concepts and assess your understanding.",
    sections: [
      {
        heading: "1. Quick Revision",
        content:
          "Review the important definitions, concepts and examples covered in the previous lessons.",
      },
      {
        heading: "2. Self Assessment",
        content:
          "Attempt practice questions to check your understanding of the topic.",
      },
      {
        heading: "3. Learning Reflection",
        content:
          "Identify what you have learned and which areas you would like to explore further.",
      },
    ],
  },
};

const options = [
  "To understand the subject and build a foundation for further learning.",
  "To avoid studying the subject.",
  "To memorise information without understanding it.",
  "To skip the basic concepts.",
];

const correctAnswer = options[0];

function LessonDetails() {
  const {
    courseId,
    semesterId,
    subjectId,
    unitId,
    lessonId,
  } = useParams();

  const lesson = lessons[lessonId] || lessons[1];

  const [selectedAnswer, setSelectedAnswer] = useState("");
  const [showResult, setShowResult] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState("");

  const isCorrect = selectedAnswer === correctAnswer;

  const handleSubmit = async () => {
    if (!selectedAnswer) {
      alert("Please select an answer first.");
      return;
    }

    const token = localStorage.getItem("token");

    if (!token) {
      setSaveMessage("Please log in again to save your progress.");
      return;
    }

    setSaving(true);
    setSaveMessage("");

    try {
      const response = await API.post(
        "/progress/save",
        {
          courseId,
          semesterId,
          subjectId,
          unitId,
          lessonId,
          completed: isCorrect,
          quizScore: isCorrect ? 100 : 0,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setShowResult(true);
      setSaveMessage(response.data.message);
    } catch (error) {
      setSaveMessage(
        error.response?.data?.message ||
          "Unable to save progress. Please try again."
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="academic-page">
      <div className="academic-content">
        <Link
          to={`/academic-hub/${courseId}/semester/${semesterId}/subject/${encodeURIComponent(subjectId)}/unit/${unitId}`}
          className="back-link"
        >
          ← Back to Unit
        </Link>

        <div className="page-heading">
          <p className="eyebrow">EDUSHARE / LEARNING SESSION</p>

          <h1>{lesson.title}</h1>

          <p>{lesson.introduction}</p>

          <p className="lesson-duration">
            Estimated duration: {lesson.duration}
          </p>
        </div>

        <div className="lesson-content">
          {lesson.sections.map((section, index) => (
            <div className="lesson-section" key={index}>
              <h2>{section.heading}</h2>
              <p>{section.content}</p>
            </div>
          ))}
        </div>

        <div className="lesson-quiz">
          <p className="eyebrow">KNOWLEDGE CHECK</p>

          <h2>Test Your Understanding</h2>

          <p>
            Why is understanding the basic concepts of a subject important?
          </p>

          <div className="lesson-options">
            {options.map((option, index) => (
              <label className="lesson-option" key={index}>
                <input
                  type="radio"
                  name="lessonAnswer"
                  value={option}
                  checked={selectedAnswer === option}
                  onChange={(event) => {
                    setSelectedAnswer(event.target.value);
                    setShowResult(false);
                    setSaveMessage("");
                  }}
                />

                <span>{option}</span>
              </label>
            ))}
          </div>

          <button
            className="stream-explore-btn"
            onClick={handleSubmit}
            disabled={saving}
          >
            {saving ? "Saving..." : "Check Answer →"}
          </button>

          {showResult && (
            <div className="lesson-result">
              {isCorrect ? (
                <>
                  <h3>Correct Answer! 🎉</h3>
                  <p>
                    Excellent! You have understood the importance of
                    learning the basic concepts.
                  </p>
                </>
              ) : (
                <>
                  <h3>Not Quite! Try Again.</h3>
                  <p>
                    The correct answer is:
                    <strong> {correctAnswer}</strong>
                  </p>
                  <p>
                    Review the lesson and try answering the question again.
                  </p>
                </>
              )}
            </div>
          )}

          {saveMessage && (
            <p className="lesson-save-message">{saveMessage}</p>
          )}
        </div>

        <div className="lesson-navigation">
          <Link
            to={`/academic-hub/${courseId}/semester/${semesterId}/subject/${encodeURIComponent(subjectId)}/unit/${unitId}`}
            className="back-link"
          >
            ← Return to Lessons
          </Link>
        </div>
      </div>
    </div>
  );
}

export default LessonDetails;
