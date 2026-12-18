
import { Link, useParams, useNavigate } from "react-router-dom";

const streamData = {
  science: {
    name: "Science",
    description: "Explore scientific concepts, research and discoveries.",
    courses: [
      { name: "B.Sc. Computer Science", id: "bsc-computer-science" },
      { name: "B.Sc. Information Technology", id: "bsc-information-technology" },
      { name: "B.Sc. Physics", id: "bsc-physics" },
      { name: "B.Sc. Chemistry", id: "bsc-chemistry" },
      { name: "B.Sc. Mathematics", id: "bsc-mathematics" },
      { name: "B.Sc. Biotechnology", id: "bsc-biotechnology" },
    ],
  },

  commerce: {
    name: "Commerce",
    description: "Explore accounting, finance, economics and business.",
    courses: [
      { name: "B.Com", id: "bcom" },
      { name: "B.Com Accounting and Finance", id: "bcom-accounting" },
      { name: "B.Com Banking and Insurance", id: "bcom-banking" },
      { name: "B.Com Financial Markets", id: "bcom-financial-markets" },
    ],
  },

  "arts-humanities": {
    name: "Arts & Humanities",
    description: "Explore literature, history, languages and society.",
    courses: [
      { name: "B.A. English", id: "ba-english" },
      { name: "B.A. Psychology", id: "ba-psychology" },
      { name: "B.A. History", id: "ba-history" },
      { name: "B.A. Economics", id: "ba-economics" },
      { name: "B.A. Political Science", id: "ba-political-science" },
      { name: "B.A. Sociology", id: "ba-sociology" },
    ],
  },

  engineering: {
    name: "Engineering & Technology",
    description: "Explore engineering, programming and technology.",
    courses: [
      { name: "B.Tech Computer Science", id: "btech-computer-science" },
      { name: "B.Tech Information Technology", id: "btech-information-technology" },
      { name: "B.E. Electronics", id: "be-electronics" },
      { name: "B.E. Mechanical Engineering", id: "be-mechanical" },
      { name: "B.E. Civil Engineering", id: "be-civil" },
    ],
  },

  management: {
    name: "Management",
    description: "Develop leadership, management and business skills.",
    courses: [
      { name: "BBA", id: "bba" },
      { name: "BMS", id: "bms" },
      { name: "Bachelor of Hotel Management", id: "hotel-management" },
      { name: "BBA Finance", id: "bba-finance" },
    ],
  },

  medical: {
    name: "Medical & Allied Sciences",
    description: "Explore healthcare, biology and medical sciences.",
    courses: [
      { name: "MBBS", id: "mbbs" },
      { name: "B.Sc. Nursing", id: "bsc-nursing" },
      { name: "Bachelor of Physiotherapy", id: "physiotherapy" },
      { name: "B.Pharm", id: "bpharm" },
      { name: "B.Sc. Medical Laboratory Technology", id: "bsc-mlt" },
      { name: "B.Sc. Radiology", id: "bsc-radiology" },
    ],
  },
};

function StreamDetails() {
  const { streamId } = useParams();
  const navigate = useNavigate();
  const stream = streamData[streamId];

  if (!stream) {
    return (
      <div className="academic-hub-page">
        <main className="academic-hub-content">
          <h1>Stream not found</h1>
          <Link to="/academic-hub">Back to Academic Hub</Link>
        </main>
      </div>
    );
  }

  return (
    <div className="academic-hub-page">
      <nav className="navbar">
        <Link to="/dashboard" className="logo">EduShare</Link>
        <Link to="/academic-hub" className="nav-link">
          Academic Hub
        </Link>
      </nav>

      <main className="academic-hub-content">
        <p className="welcome-tag">EXPLORE YOUR INTERESTS</p>

        <h1>{stream.name}</h1>

        <p className="academic-hub-intro">
          {stream.description}
          {" "}Choose a course to explore its semesters and subjects.
        </p>

        <h2>Available Courses</h2>

        <div className="academic-stream-grid">
          {stream.courses.map((course) => (
            <div className="academic-stream-card" key={course.id}>
              <span className="stream-icon">📚</span>

              <h3>{course.name}</h3>

              <p>
                Explore course structure, semesters and learning resources.
              </p>

              <button
                className="stream-explore-btn"
                onClick={() =>
                  navigate(`/academic-hub/${streamId}/course/${course.id}`)
                }
              >
                View Course →
              </button>
            </div>
          ))}
        </div>

        <Link
          to="/academic-hub"
          className="nav-link"
          style={{ display: "inline-block", marginTop: "35px" }}
        >
          ← Back to Academic Hub
        </Link>
      </main>
    </div>
  );
}

export default StreamDetails;
