
import { Link } from "react-router-dom";

function Dashboard() {
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/login";
  };

  return (
    <div className="dashboard-page">

      {/* Navigation Bar */}
      <nav className="dashboard-navbar">
        <Link to="/" className="dashboard-logo">
          EduShare<span>.</span>
        </Link>

        <div className="dashboard-nav-actions">
          <span>Welcome, {user.fullName || "Student"}</span>

          <button
            className="dashboard-logout"
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>
      </nav>

      {/* Dashboard Content */}
      <main className="dashboard-content">

        <section className="dashboard-welcome">
          <p className="eyebrow">YOUR LEARNING SPACE</p>

          <h1>
            Hello, {user.fullName || "Student"}! 👋
          </h1>

          <p>
            Welcome to EduShare. Continue learning, explore
            new subjects and achieve your academic goals.
          </p>
        </section>

        {/* Academic Profile */}
        <section className="dashboard-profile">
          <div>
            <p className="eyebrow">YOUR ACADEMIC PROFILE</p>
            <h2>My Academic Details</h2>
          </div>

          <div className="dashboard-profile-details">
            <div>
              <span>Academic Stream</span>
              <h3>{user.academicStream || "Not selected"}</h3>
            </div>

            <div>
              <span>Course</span>
              <h3>{user.course || "Not selected"}</h3>
            </div>

            <div>
              <span>Current Semester</span>
              <h3>{user.currentSemester || "Not selected"}</h3>
            </div>
          </div>
        </section>

        {/* Dashboard Feature Cards */}
        <section className="dashboard-features">

          <div className="dashboard-section-heading">
            <p className="eyebrow">EXPLORE EDUSHARE</p>
            <h2>Your Learning Activities</h2>
          </div>

          <div className="dashboard-cards">

            {/* My Learning */}
            <Link
              to="/academic-hub"
              className="dashboard-card"
            >
              <span>📚</span>
              <h3>My Learning</h3>
              <p>
                Explore academic streams, courses,
                subjects and learning sessions.
              </p>
            </Link>

            {/* Daily Challenges */}
            <Link
              to="/challenges"
              className="dashboard-card"
            >
              <span>⚡</span>
              <h3>Daily Challenges</h3>
              <p>
                Test your knowledge through
                interesting learning challenges.
              </p>
            </Link>

            {/* Achievements */}
            <Link
              to="/achievements"
              className="dashboard-card"
            >
              <span>🏆</span>
              <h3>Achievements</h3>
              <p>
                Explore your milestones, badges
                and learning achievements.
              </p>
            </Link>

            {/* Resource Library */}
            <Link
              to="/resources"
              className="dashboard-card"
            >
              <span>📁</span>
              <h3>Resource Library</h3>
              <p>
                Discover and share notes,
                presentations and study materials.
              </p>
            </Link>

            {/* My Progress */}
            <Link
              to="/progress"
              className="dashboard-card"
            >
              <span>📊</span>
              <h3>My Progress</h3>
              <p>
                View your completed lessons
                and quiz scores.
              </p>
            </Link>

          </div>
        </section>

        {/* Back to Home */}
        <div className="dashboard-home-link">
          <Link to="/">
            ← Back to Home
          </Link>
        </div>

      </main>
    </div>
  );
}

export default Dashboard;
