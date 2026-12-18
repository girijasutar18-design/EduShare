
import { Link } from "react-router-dom";

function ResourceLibrary() {
  const resources = [
    {
      title: "Study Notes",
      description: "Subject-wise notes to help you understand important concepts.",
      icon: "📒",
      type: "Notes",
    },
    {
      title: "Presentation Materials",
      description: "Helpful presentations for learning and revision.",
      icon: "📊",
      type: "Presentations",
    },
    {
      title: "Practice Questions",
      description: "Questions to practise and test your understanding.",
      icon: "📝",
      type: "Practice",
    },
    {
      title: "Reference Materials",
      description: "Additional learning materials for different subjects.",
      icon: "📚",
      type: "References",
    },
  ];

  return (
    <div className="academic-page">
      <div className="academic-content">

        <Link to="/dashboard" className="back-link">
          ← Back to Dashboard
        </Link>

        <p className="eyebrow">LEARNING RESOURCES</p>
        <h1>Resource Library</h1>

        <p>
          Explore different types of educational materials
          to support your learning and revision.
        </p>

        <div className="resource-grid">
          {resources.map((resource, index) => (
            <div className="resource-card" key={index}>
              <span>{resource.icon}</span>
              <small>{resource.type}</small>
              <h2>{resource.title}</h2>
              <p>{resource.description}</p>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default ResourceLibrary;
