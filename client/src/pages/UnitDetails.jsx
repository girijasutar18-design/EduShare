
import { Link, useNavigate, useParams } from "react-router-dom";

function UnitDetails() {
  const { courseId, semesterId, subjectId, unitId } = useParams();
  const navigate = useNavigate();

  const unitNumber = Number(unitId);

  const unitTitles = {
    1: "Introduction and Fundamentals",
    2: "Core Concepts and Principles",
    3: "Applications and Practice",
    4: "Advanced Topics and Revision",
  };

  const unitTitle =
    unitTitles[unitNumber] || `Unit ${unitId}`;

  const lessons = [
    {
      number: 1,
      title: "Introduction to the Topic",
      description:
        "Understand the meaning, importance and basic background of this unit.",
      duration: "15 minutes",
    },
    {
      number: 2,
      title: "Important Concepts",
      description:
        "Learn the main concepts and principles through simple explanations.",
      duration: "20 minutes",
    },
    {
      number: 3,
      title: "Detailed Explanation and Examples",
      description:
        "Explore the topic in detail through examples and practical applications.",
      duration: "25 minutes",
    },
    {
      number: 4,
      title: "Practice and Application",
      description:
        "Apply your understanding through activities and practice questions.",
      duration: "20 minutes",
    },
    {
      number: 5,
      title: "Revision and Assessment",
      description:
        "Review important points and check your understanding.",
      duration: "15 minutes",
    },
  ];

  return (
    <div className="academic-hub-page">
      <div className="academic-hub-content">

        <Link
          to={`/academic-hub/${courseId}/semester/${semesterId}/subject/${encodeURIComponent(subjectId)}`}
          className="back-link"
        >
          ← Back to Subject
        </Link>

        <div className="stream-heading">
          <p className="section-label">YOUR LEARNING SPACE</p>
          <h1>{unitTitle}</h1>
          <p>
            {subjectId} · Semester {semesterId}
          </p>
        </div>

        <div className="academic-stream-card">
          <span className="stream-icon">🎯</span>

          <h2>What you will learn</h2>

          <p>
            Complete this unit to understand its fundamental
            concepts, explore important principles, practise
            what you learn and revise the key topics.
          </p>

          <h3>Learning Objectives</h3>

          <ul className="unit-objectives">
            <li>Understand the basic concepts of the unit.</li>
            <li>Explain important terms and principles.</li>
            <li>Apply concepts to relevant examples.</li>
            <li>Evaluate your understanding through practice.</li>
          </ul>
        </div>

        <div className="stream-heading unit-lessons-heading">
          <p className="section-label">YOUR LEARNING PATH</p>
          <h2>Lessons in this Unit</h2>
          <p>Follow the lessons to complete this unit.</p>
        </div>

        <div className="academic-stream-grid">
          {lessons.map((lesson) => (
            <div
              className="academic-stream-card"
              key={lesson.number}
            >
              <span className="stream-icon">📖</span>

              <h2>
                Lesson {lesson.number}: {lesson.title}
              </h2>

              <p>{lesson.description}</p>

              <p className="lesson-duration">
                Estimated time: {lesson.duration}
              </p>

              <button
                className="stream-explore-btn"
                onClick={() =>
                  navigate(
                    `/academic-hub/${courseId}/semester/${semesterId}/subject/${encodeURIComponent(subjectId)}/unit/${unitId}/lesson/${lesson.number}`
                  )
                }
              >
                Start Lesson →
              </button>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default UnitDetails;
