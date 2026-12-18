
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../api/axios";

function ProgressDashboard() {
  const [progress, setProgress] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProgress = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        setError("Please log in to view your progress.");
        setLoading(false);
        return;
      }

      try {
        const response = await API.get("/progress/my-progress", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setProgress(response.data.progress || []);
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Unable to load your progress. Please try again."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProgress();
  }, []);

  const completedLessons = progress.filter(
    (item) => item.completed
  ).length;

  const totalAttempts = progress.reduce(
    (total, item) => total + (item.quizAttempts || 0),
    0
  );

  const averageScore =
    progress.length > 0
      ? Math.round(
          progress.reduce(
            (total, item) => total + (item.quizScore || 0),
            0
          ) / progress.length
        )
      : 0;

  if (loading) {
    return (
      <div className="progress-page">
        <h2>Loading your learning progress...</h2>
      </div>
    );
  }

  return (
    <div className="progress-page">
      <div className="progress-container">
        <Link to="/dashboard" className="back-link">
          ← Back to Dashboard
        </Link>

        <div className="progress-heading">
          <p className="eyebrow">YOUR LEARNING JOURNEY</p>
          <h1>My Progress</h1>
          <p>
            Track your learning activities, completed lessons
            and quiz performance.
          </p>
        </div>

        {error && (
          <p className="progress-error">{error}</p>
        )}

        {!error && (
          <>
            <div className="progress-stats">
              <div className="progress-stat-card">
                <span className="progress-icon">📚</span>
                <h2>{completedLessons}</h2>
                <p>Lessons Completed</p>
              </div>

              <div className="progress-stat-card">
                <span className="progress-icon">✏️</span>
                <h2>{totalAttempts}</h2>
                <p>Quiz Attempts</p>
              </div>

              <div className="progress-stat-card">
                <span className="progress-icon">🎯</span>
                <h2>{averageScore}%</h2>
                <p>Average Latest Score</p>
              </div>
            </div>

            <section className="progress-history">
              <h2>Learning History</h2>

              {progress.length === 0 ? (
                <div className="progress-empty">
                  <h3>Your learning journey starts here!</h3>
                  <p>
                    Complete a lesson and attempt its quiz
                    to see your progress here.
                  </p>
                  <Link
                    to="/academic-hub"
                    className="stream-explore-btn"
                  >
                    Explore Courses →
                  </Link>
                </div>
              ) : (
                <div className="progress-list">
                  {progress.map((item) => (
                    <div
                      className="progress-item"
                      key={item._id}
                    >
                      <div>
                        <h3>
                          {item.subjectId}
                        </h3>

                        <p>
                          Course: {item.courseId} |
                          Semester: {item.semesterId}
                        </p>

                        <p>
                          Unit {item.unitId} · Lesson {item.lessonId}
                        </p>

                        <p>
                          Last accessed:{" "}
                          {new Date(
                            item.lastAccessed
                          ).toLocaleString()}
                        </p>
                      </div>

                      <div className="progress-item-result">
                        <span
                          className={
                            item.completed
                              ? "progress-completed"
                              : "progress-pending"
                          }
                        >
                          {item.completed
                            ? "Completed"
                            : "In Progress"}
                        </span>

                        <strong>
                          {item.quizScore || 0}%
                        </strong>

                        <small>
                          {item.quizAttempts || 0} attempts
                        </small>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </>
        )}
      </div>
    </div>
  );
}

export default ProgressDashboard;
