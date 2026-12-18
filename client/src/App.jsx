
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import "./App.css";
import Dashboard from "./pages/Dashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import AcademicHub from "./pages/AcademicHub";
import StreamDetails from "./pages/StreamDetails";
import CourseDetails from "./pages/CourseDetails";
import SubjectLibrary from "./pages/SubjectLibrary";
import SubjectDetails from "./pages/SubjectDetails";
import UnitDetails from "./pages/UnitDetails";
import LessonDetails from "./pages/LessonDetails";
import ProgressDashboard from "./pages/ProgressDashboard";
import ResourceLibrary from "./pages/ResourceLibrary";
import DailyChallenges from "./pages/DailyChallenges";
import Achievements from "./pages/Achievements";

function Home() {
  const streams = [
    {
      name: "Science",
      description: "Explore Physics, Chemistry, Biology and Mathematics.",
      icon: "🔬",
    },
    {
      name: "Commerce",
      description: "Learn Accounting, Economics, Business and Finance.",
      icon: "📊",
    },
    {
      name: "Arts & Humanities",
      description: "Discover History, Psychology, Literature and more.",
      icon: "🎨",
    },
    {
      name: "Engineering & Technology",
      description: "Build knowledge in Engineering, Programming and Technology.",
      icon: "💻",
    },
    {
      name: "Management",
      description: "Develop skills in Marketing, HR and Business Management.",
      icon: "📈",
    },
    {
      name: "Medical & Allied Sciences",
      description: "Explore Healthcare, Nursing and Life Sciences.",
      icon: "🩺",
    },
  ];

  return (
    <div className="app">
      <nav className="navbar">
        <h2 className="logo">Edu<span>Share</span></h2>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#streams">Explore</a>
          <a href="#features">Features</a>
        </div>

        <div className="nav-buttons">
          <Link to="/login" className="login-btn">Log In</Link>
          <Link to="/register" className="signup-btn">Sign Up</Link>
        </div>
      </nav>

      <main>
        <section className="hero-section" id="home">
          <div className="hero-content">
            <p className="welcome-tag">WELCOME TO EDUSHARE</p>

            <h1>
              Learn. Explore.
              <br />
              <span>Achieve. Repeat.</span>
            </h1>

            <p className="hero-description">
              Your learning journey starts here! Explore educational
              resources, learn new concepts, test your knowledge
              and grow together with a community of students.
            </p>

            <div className="hero-buttons">
              <Link to="/register" className="signup-btn">
                Start Learning →
              </Link>
              <a href="#streams" className="explore-btn">
                Explore Subjects
              </a>
            </div>

            <p className="hero-note">
              One platform. Multiple streams. Endless possibilities.
            </p>
          </div>

          <div className="hero-visual">
            <div className="visual-card">
              <span className="book-icon">📚</span>
              <h3>Your Knowledge Hub</h3>
              <p>Learn something new every day!</p>
              <div className="visual-tags">
                <span>Learn</span>
                <span>Practice</span>
                <span>Grow</span>
              </div>
            </div>

            <div className="floating-icon icon-one">💡</div>
            <div className="floating-icon icon-two">🏆</div>
            <div className="floating-icon icon-three">⭐</div>
          </div>
        </section>

        <section className="streams-section" id="streams">
          <div className="section-heading">
            <p className="section-tag">FIND YOUR LEARNING PATH</p>
            <h2>Explore Your Academic World</h2>
            <p>
              Choose your stream and discover learning resources
              designed for your academic journey.
            </p>
          </div>

          <div className="streams-grid">
            {streams.map((stream) => (
              <div className="stream-card" key={stream.name}>
                <div className="stream-icon">{stream.icon}</div>
                <h3>{stream.name}</h3>
                <p>{stream.description}</p>
                <a href="#features">Explore More →</a>
              </div>
            ))}
          </div>
        </section>

        <section className="features-section" id="features">
          <div className="section-heading">
            <p className="section-tag">LEARN BEYOND CLASSROOMS</p>
            <h2>Everything You Need to Grow</h2>
          </div>

          <div className="features-grid">
            <div className="feature-card">
              <span>📖</span>
              <h3>Structured Learning</h3>
              <p>Learn through organized subjects, units and sessions.</p>
            </div>

            <div className="feature-card">
              <span>🧠</span>
              <h3>Interactive Practice</h3>
              <p>Improve your knowledge with quizzes and challenges.</p>
            </div>

            <div className="feature-card">
              <span>🏅</span>
              <h3>Track Your Progress</h3>
              <p>Earn achievements and celebrate your learning milestones.</p>
            </div>

            <div className="feature-card">
              <span>🤝</span>
              <h3>Share Resources</h3>
              <p>Discover and share useful study materials with students.</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <h2 className="logo">Edu<span>Share</span></h2>
        <p>Learn. Explore. Achieve. Repeat.</p>
        <p>© 2026 EduShare. All rights reserved.</p>
      </footer>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
  <Route path="/" element={<Home />} />
  <Route path="/login" element={<Login />} />
  <Route path="/register" element={<Register />} />

  <Route element={<ProtectedRoute />}>
    <Route path="/dashboard" element={<Dashboard />} />
  </Route>
  <Route element={<ProtectedRoute />}>
  <Route path="/dashboard" element={<Dashboard />} />
  <Route path="/academic-hub" element={<AcademicHub />} />
</Route>
<Route path="/academic-hub/:streamId" element={<StreamDetails />} />
<Route
  path="/academic-hub/:streamId/course/:courseId"
  element={<CourseDetails />}
/>
<Route
  path="/academic-hub/:courseId/semester/:semesterId"
  element={<SubjectLibrary />}
/>
<Route
  path="/academic-hub/:courseId/semester/:semesterId/subject/:subjectId"
  element={<SubjectDetails />}
/>
<Route
  path="/academic-hub/:courseId/semester/:semesterId/subject/:subjectId/unit/:unitId"
  element={<UnitDetails />}
/>
<Route
  path="/academic-hub/:courseId/semester/:semesterId/subject/:subjectId/unit/:unitId/lesson/:lessonId"
  element={<LessonDetails />}
/>
<Route
  path="/progress"
  element={<ProgressDashboard />}
/>
<Route path="/resources" element={<ResourceLibrary />} />
<Route path="/challenges" element={<DailyChallenges />} />
<Route path="/achievements" element={<Achievements />} />
</Routes>
    </BrowserRouter>
  );
}

export default App;
