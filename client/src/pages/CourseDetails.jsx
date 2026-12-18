
import { Link, useParams, useNavigate } from "react-router-dom";

const courseData = {
  // SCIENCE
  "bsc-computer-science": {
    name: "B.Sc. Computer Science",
    duration: 3,
    description: "Study programming, algorithms, databases, software development and computer systems.",
  },
  "bsc-information-technology": {
    name: "B.Sc. Information Technology",
    duration: 3,
    description: "Explore networking, web development, databases, information systems and cybersecurity.",
  },
  "bsc-physics": {
    name: "B.Sc. Physics",
    duration: 3,
    description: "Understand mechanics, electricity, optics, thermodynamics and modern physics.",
  },
  "bsc-chemistry": {
    name: "B.Sc. Chemistry",
    duration: 3,
    description: "Explore organic, inorganic and physical chemistry, chemical reactions and laboratory studies.",
  },
  "bsc-mathematics": {
    name: "B.Sc. Mathematics",
    duration: 3,
    description: "Study algebra, calculus, statistics, geometry and mathematical reasoning.",
  },
  "bsc-biotechnology": {
    name: "B.Sc. Biotechnology",
    duration: 3,
    description: "Explore genetics, microbiology, molecular biology and biotechnology applications.",
  },

  // COMMERCE
  "bcom": {
    name: "B.Com",
    duration: 3,
    description: "Learn accounting, taxation, economics, finance and business practices.",
  },
  "bcom-accounting": {
    name: "B.Com Accounting and Finance",
    duration: 3,
    description: "Study financial accounting, auditing, taxation and financial management.",
  },
  "bcom-banking": {
    name: "B.Com Banking and Insurance",
    duration: 3,
    description: "Explore banking operations, insurance, risk management and financial services.",
  },
  "bcom-financial-markets": {
    name: "B.Com Financial Markets",
    duration: 3,
    description: "Understand investments, stock markets, securities and financial institutions.",
  },

  // ARTS AND HUMANITIES
  "ba-english": {
    name: "B.A. English",
    duration: 3,
    description: "Explore literature, poetry, language, communication and critical thinking.",
  },
  "ba-psychology": {
    name: "B.A. Psychology",
    duration: 3,
    description: "Study human behaviour, cognition, personality and psychological theories.",
  },
  "ba-history": {
    name: "B.A. History",
    duration: 3,
    description: "Explore historical events, civilizations, cultures and social developments.",
  },
  "ba-economics": {
    name: "B.A. Economics",
    duration: 3,
    description: "Study microeconomics, macroeconomics, public finance and economic development.",
  },
  "ba-political-science": {
    name: "B.A. Political Science",
    duration: 3,
    description: "Explore political theories, governance, public administration and international relations.",
  },
  "ba-sociology": {
    name: "B.A. Sociology",
    duration: 3,
    description: "Understand society, social institutions, culture and social change.",
  },

  // ENGINEERING AND TECHNOLOGY
  "btech-computer-science": {
    name: "B.Tech Computer Science",
    duration: 4,
    description: "Study computer engineering, algorithms, software development and computing systems.",
  },
  "btech-information-technology": {
    name: "B.Tech Information Technology",
    duration: 4,
    description: "Explore software systems, networks, databases and information technology.",
  },
  "be-electronics": {
    name: "B.E. Electronics",
    duration: 4,
    description: "Study electronic circuits, communication systems, signals and embedded systems.",
  },
  "be-mechanical": {
    name: "B.E. Mechanical Engineering",
    duration: 4,
    description: "Explore mechanics, thermodynamics, manufacturing and machine design.",
  },
  "be-civil": {
    name: "B.E. Civil Engineering",
    duration: 4,
    description: "Study structural engineering, construction, surveying and environmental engineering.",
  },

  // MANAGEMENT
  "bba": {
    name: "BBA",
    duration: 3,
    description: "Develop knowledge of management, marketing, finance and entrepreneurship.",
  },
  "bms": {
    name: "BMS",
    duration: 3,
    description: "Study business administration, organisational behaviour and management strategies.",
  },
  "hotel-management": {
    name: "Bachelor of Hotel Management",
    duration: 4,
    description: "Explore hospitality, hotel operations, food services and tourism management.",
  },
  "bba-finance": {
    name: "BBA Finance",
    duration: 3,
    description: "Learn financial planning, investment, banking and corporate finance.",
  },

  // MEDICAL AND ALLIED SCIENCES
  "mbbs": {
    name: "MBBS",
    duration: 5.5,
    description: "Study anatomy, physiology, pathology, pharmacology and clinical medicine.",
    semesterCount: 10,
  },
  "bsc-nursing": {
    name: "B.Sc. Nursing",
    duration: 4,
    description: "Explore nursing practice, patient care, anatomy and community health.",
  },
  "physiotherapy": {
    name: "Bachelor of Physiotherapy",
    duration: 4.5,
    description: "Study human movement, rehabilitation, exercise therapy and physical assessment.",
    semesterCount: 9,
  },
  "bpharm": {
    name: "B.Pharm",
    duration: 4,
    description: "Explore pharmaceutical chemistry, pharmacology, drug formulation and pharmacy practice.",
  },
  "bsc-mlt": {
    name: "B.Sc. Medical Laboratory Technology",
    duration: 3,
    description: "Study clinical pathology, microbiology, biochemistry and laboratory techniques.",
  },
  "bsc-radiology": {
    name: "B.Sc. Radiology",
    duration: 3,
    description: "Explore medical imaging, radiographic techniques and patient safety.",
  },
};

function CourseDetails() {
  const { courseId } = useParams();
  const navigate = useNavigate();

  const course = courseData[courseId];

  if (!course) {
    return (
      <div className="academic-hub-page">
        <main className="academic-hub-content">
          <h1>Course not found</h1>
          <Link to="/academic-hub">Back to Academic Hub</Link>
        </main>
      </div>
    );
  }

  const totalSemesters =
    course.semesterCount || course.duration * 2;

  const semesters = Array.from(
    { length: totalSemesters },
    (_, index) => index + 1
  );

  return (
    <div className="academic-hub-page">
      <nav className="navbar">
        <Link to="/dashboard" className="logo">
          EduShare
        </Link>

        <Link to="/academic-hub" className="nav-link">
          Academic Hub
        </Link>
      </nav>

      <main className="academic-hub-content">
        <p className="welcome-tag">YOUR ACADEMIC JOURNEY</p>

        <h1>{course.name}</h1>

        <p className="academic-hub-intro">
          {course.description}
        </p>

        <h2>Course Overview</h2>

        <div className="academic-stream-grid">
          <div className="academic-stream-card">
            <span className="stream-icon">🎓</span>
            <h3>Course Duration</h3>
            <p>{course.duration} Years</p>
          </div>

          <div className="academic-stream-card">
            <span className="stream-icon">📚</span>
            <h3>Total Semesters</h3>
            <p>{totalSemesters} Semesters</p>
          </div>
        </div>

        <h2 style={{ marginTop: "50px" }}>
          Select Your Semester
        </h2>

        <p className="academic-hub-intro">
          Choose a semester to explore subjects, units,
          lessons and learning resources.
        </p>

        <div className="academic-stream-grid">
          {semesters.map((semester) => (
            <div
              className="academic-stream-card"
              key={semester}
            >
              <span className="stream-icon">📖</span>

              <h3>Semester {semester}</h3>

              <p>
                Year {Math.ceil(semester / 2)}
              </p>

              <button
                className="stream-explore-btn"
                onClick={() =>
                  navigate(
                    `/academic-hub/${courseId}/semester/${semester}`
                  )
                }
              >
                Explore Subjects →
              </button>
            </div>
          ))}
        </div>

        <Link
          to="/academic-hub"
          className="nav-link"
          style={{
            display: "inline-block",
            marginTop: "35px",
          }}
        >
          ← Back to Academic Hub
        </Link>
      </main>
    </div>
  );
}

export default CourseDetails;
