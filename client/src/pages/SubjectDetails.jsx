
import { Link, useNavigate, useParams } from "react-router-dom";

function SubjectDetails() {
  const { courseId, semesterId, subjectId } = useParams();
  const navigate = useNavigate();

  const units = [
    {
      number: 1,
      title: "Introduction and Fundamentals",
      description:
        "Understand the basic concepts, definitions and foundations of the subject.",
      topics: ["Introduction to the subject", "Basic terminology", "Importance and applications"],
    },
    {
      number: 2,
      title: "Core Concepts and Principles",
      description:
        "Explore important concepts and principles through detailed explanations.",
      topics: ["Fundamental principles", "Important concepts", "Key theories and methods"],
    },
    {
      number: 3,
      title: "Applications and Practice",
      description:
        "Apply your knowledge through examples, activities and practice questions.",
      topics: ["Practical applications", "Solved examples", "Practice activities"],
    },
    {
      number: 4,
      title: "Advanced Topics and Revision",
      description:
        "Explore further concepts and revise what you have learned.",
      topics: ["Advanced concepts", "Important questions", "Revision and assessment"],
    },
  ];

  return (
    <div className="academic-hub-page">
      <div className="academic-hub-content">

        <Link
          to={`/academic-hub/${courseId}/semester/${semesterId}`}
          className="back-link"
        >
          ← Back to Subjects
        </Link>

        <div className="stream-heading">
          <p className="section-label">YOUR LEARNING SPACE</p>

          <h1>{subjectId}</h1>

          <p>
            Semester {semesterId} · Explore concepts, study materials,
            practice activities and revision resources.
          </p>
        </div>

        <div className="academic-stream-card subject-overview">
          <span className="stream-icon">📚</span>

          <h2>About this Subject</h2>

          <p>
            Welcome to your {subjectId} learning space!
            Explore the subject through structured units,
            lessons, examples, practice activities and assessments.
            Learn at your own pace and track your progress as you go.
          </p>

          <h3>What you will do</h3>

          <ul className="unit-objectives">
            <li>Understand important concepts and fundamentals.</li>
            <li>Study topics through structured learning units.</li>
            <li>Practise your knowledge through activities.</li>
            <li>Revise topics and assess your understanding.</li>
          </ul>
        </div>

        <div className="stream-heading">
          <p className="section-label">SUBJECT CONTENT</p>

          <h2>Explore Your Units</h2>

          <p>
            Select a unit to explore its lessons and learning activities.
          </p>
        </div>

        <div className="academic-stream-grid">
          {units.map((unit) => (
            <div
              className="academic-stream-card"
              key={unit.number}
            >
              <span className="stream-icon">📖</span>

              <h2>
                Unit {unit.number}: {unit.title}
              </h2>

              <p>{unit.description}</p>

              <h3>Topics covered</h3>

              <ul className="unit-objectives">
                {unit.topics.map((topic, index) => (
                  <li key={index}>{topic}</li>
                ))}
              </ul>

              <button
                className="stream-explore-btn"
                onClick={() =>
                  navigate(
                    `/academic-hub/${courseId}/semester/${semesterId}/subject/${encodeURIComponent(subjectId)}/unit/${unit.number}`
                  )
                }
              >
                Explore Unit →
              </button>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default SubjectDetails;
