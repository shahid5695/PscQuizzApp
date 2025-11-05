import React from "react";
import { useNavigate } from "react-router-dom";

function Home({ user }) {
  const navigate = useNavigate();

  const startQuiz = () => {
    navigate("/quiz");
  };

  return (
    <div className="container mt-5 text-center">
      <h2>Welcome, {user?.name} 👋</h2>
      <p className="mt-3">Ready to test your knowledge? Click below to begin the quiz!</p>
      <button className="btn btn-primary mt-3" onClick={startQuiz}>
        Start Quiz
      </button>
    </div>
  );
}

export default Home;
