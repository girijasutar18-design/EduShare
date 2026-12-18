
import { Link, useNavigate } from "react-router-dom";

const streams = [
  {
    name: "Science",
    id: "science",
    icon: "🔬",
    description:
      "Explore scientific concepts, experiments, research and discoveries.",
    color: "stream-science",
  },
  {
    name: "Commerce",
    id: "commerce",
    icon: "📊",
    description:
      "Learn accounting, finance, economics and business.",
    color: "stream-commerce",
  },
  {
    name: "Arts & Humanities",
    id: "arts-humanities",
    icon: "🎨",
    description:
      "Discover literature, history, languages, psychology and society.",
    color: "stream-arts",
  },
  {
    name: "Engineering & Technology",
    id: "engineering",
    icon: "💻",
    description:
      "Explore engineering, programming, innovation and technology.",
    color: "stream-engineering",
  },
  {
    name: "Management",
    id: "management",
    icon: "📈",
    description:
      "Develop leadership, management, entrepreneurship and business skills.",
    color: "stream-management",
  },
  {
    name: "Medical & Allied Sciences",
    id: "medical",
    icon: "🩺",
    description:
      "Study healthcare, biology, medical sciences and patient care.",
    color: "stream-medical",
  },
];

function AcademicHub() {
  const navigate = useNavigate();

  return (
    <div className="academic-hub-page">
      {/* Navigation Bar */}
      <nav className="navbar">
        <Link to="/dashboard" className="logo">
          EduShare
        </Link>

        <Link to="/dashboard" className="nav-link">
          My Dashboard
        </Link>
      </nav>

      {/* Academic Hub Content */}
      <main className="academic-hub-content">
        <p className="welcome-tag">
          YOUR LEARNING UNIVERSE
        </p>

        <h1>
          Explore your academic world.
        </h1>

        <p className="academic-hub-intro">
          Choose your academic stream and discover courses,
          subjects, learning sessions and educational resources.
          Learn at your own pace and explore new areas of knowledge.
        </p>

        <h2>
          Explore Academic Streams
        </h2>

        {/* Academic Stream Cards */}
        <div className="academic-stream-grid">
          {streams.map((stream) => (
            <div
              className={`academic-stream-card ${stream.color}`}
              key={stream.id}
            >
              <span className="stream-icon">
                {stream.icon}
              </span>

              <h3>
                {stream.name}
              </h3>

              <p>
                {stream.description}
              </p>

              <button
                className="stream-explore-btn"
                onClick={() =>
                  navigate(`/academic-hub/${stream.id}`)
                }
              >
                Explore Stream →
              </button>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

export default AcademicHub;
