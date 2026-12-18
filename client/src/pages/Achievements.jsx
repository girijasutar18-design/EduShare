
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../api/axios";

function Achievements() {
  const [progress, setProgress] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProgress = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await API.get("/progress/my-progress", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setProgress(response.data.progress || []);
      } catch (err) {
        setError(
          err.response?.data?.message || "Unable to load achievements."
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

  const quizRecords = progress.filter(
    (item) => item.quizAttempts > 0
  );

  const averageScore = quizRecords.length
    ? Math.round(
        quizRecords.reduce((total, item) => total + item.quizScore, 0) /
          quizRecords.length
      )
    : 0;

  return (
    <div className="academic-page">
      <div className="academic-content">

        <Link to="/dashboard" className="back-link">
          ← Back to Dashboard
        </Link>

        <p className="eyebrow">YOUR LEARNING MILESTONES</p>
        <h1>My Achievements</h1>

        <p>
          Take a look at your learning progress and the milestones
          you have reached.
        </p>

        {loading ? (
          <p>Loading achievements...</p>
        ) : error ? (
          <p className="progress-error">{error}</p>
        ) : (
          <div className="achievement-grid">

            <div className="achievement-card">
              <span>📚</span>
              <h2>{completedLessons}</h2>
              <h3>Lessons Completed</h3>
              <p>Lessons you have successfully completed.</p>
            </div>

            <div className="achievement-card">
              <span>✏️</span>
              <h2>{totalAttempts}</h2>
              <h3>Quiz Attempts</h3>
              <p>Total quiz attempts recorded.</p>
            </div>

            <div className="achievement-card">
              <span>🎯</span>
              <h2>{averageScore}%</h2>
              <h3>Average Quiz Score</h3>
              <p>Your average score across recorded quiz results.</p>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}

export default Achievements;
