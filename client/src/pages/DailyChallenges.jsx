
import { useState } from "react";
import { Link } from "react-router-dom";

function DailyChallenges() {
  const questions = [
    {
      question: "Which language is mainly used to structure web pages?",
      options: ["CSS", "HTML", "Python", "Java"],
      answer: "HTML",
    },
    {
      question: "Which planet is known as the Red Planet?",
      options: ["Earth", "Venus", "Mars", "Jupiter"],
      answer: "Mars",
    },
    {
      question: "What is the full form of CPU?",
      options: [
        "Central Processing Unit",
        "Computer Personal Unit",
        "Central Program Utility",
        "Control Processing User",
      ],
      answer: "Central Processing Unit",
    },
  ];

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState("");
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);

  const handleAnswer = () => {
    if (!selectedAnswer) return;

    if (selectedAnswer === questions[currentQuestion].answer) {
      setScore(score + 1);
    }

    setShowResult(true);
  };

  const nextQuestion = () => {
    setSelectedAnswer("");
    setShowResult(false);
    setCurrentQuestion(currentQuestion + 1);
  };

  const restartQuiz = () => {
    setCurrentQuestion(0);
    setSelectedAnswer("");
    setShowResult(false);
    setScore(0);
  };

  const finished = currentQuestion === questions.length;

  return (
    <div className="academic-page">
      <div className="academic-content">

        <Link to="/dashboard" className="back-link">
          ← Back to Dashboard
        </Link>

        <p className="eyebrow">TEST YOUR KNOWLEDGE</p>
        <h1>Daily Challenges</h1>

        <p>Answer these simple questions and test what you know!</p>

        <div className="challenge-card">

          {finished ? (
            <>
              <h2>Challenge Completed!</h2>
              <p>
                Your score: {score} out of {questions.length}
              </p>

              <button onClick={restartQuiz}>
                Try Again
              </button>
            </>
          ) : (
            <>
              <p>
                Question {currentQuestion + 1} of {questions.length}
              </p>

              <h2>{questions[currentQuestion].question}</h2>

              <div className="challenge-options">
                {questions[currentQuestion].options.map((option) => (
                  <button
                    key={option}
                    className={
                      selectedAnswer === option ? "selected-option" : ""
                    }
                    onClick={() => !showResult && setSelectedAnswer(option)}
                    disabled={showResult}
                  >
                    {option}
                  </button>
                ))}
              </div>

              {showResult && (
                <p className="challenge-feedback">
                  {selectedAnswer === questions[currentQuestion].answer
                    ? "Correct answer!"
                    : `Incorrect. Correct answer: ${questions[currentQuestion].answer}`}
                </p>
              )}

              {!showResult ? (
                <button
                  onClick={handleAnswer}
                  disabled={!selectedAnswer}
                >
                  Check Answer
                </button>
              ) : (
                <button onClick={nextQuestion}>
                  {currentQuestion === questions.length - 1
                    ? "View Score"
                    : "Next Question"}
                </button>
              )}
            </>
          )}

        </div>
      </div>
    </div>
  );
}

export default DailyChallenges;
