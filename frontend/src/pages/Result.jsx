import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

function Result() {
  const location = useLocation();
  const navigate = useNavigate();

  const { score, total } = location.state || { score: 0, total: 0 };

  return (
    <div className="container text-center mt-5">
      <h2 className="mb-3">🎉 Quiz Completed!</h2>
      <h4>Your Score: {score} / {total}</h4>
      <p className="mt-3">
        {score === total
          ? "Excellent! Perfect Score! 💪"
          : score > total / 2
          ? "Good job! Keep improving! 👍"
          : "Don’t worry, you’ll do better next time! 😊"}
      </p>
      <button className="btn btn-primary mt-4" onClick={() => navigate("/")}>
        Go to Home
      </button>
    </div>
  );
}

export default Result;
