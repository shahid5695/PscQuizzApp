import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";

function Quiz({ user }) {
  const navigate = useNavigate();
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selected, setSelected] = useState("");
  const [score, setScore] = useState(0);
  const [timer, setTimer] = useState(30);

  // Fetch questions
  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        const res = await API.get("/questions/random/5", {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        });
        setQuestions(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchQuestions();
  }, []);

  // 30-second timer
  useEffect(() => {
    if (timer === 0) handleNext();

    const countdown = setInterval(() => {
      setTimer((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(countdown);
  }, [timer]);

  const handleNext = () => {
    if (selected) {
      if (selected === questions[currentIndex].correctAnswer) {
        setScore((prev) => prev + 1);
      }
    }

    if (currentIndex + 1 < questions.length) {
      setCurrentIndex(currentIndex + 1);
      setSelected("");
      setTimer(30);
    } else {
      navigate("/result", { state: { score, total: questions.length } });
    }
  };

  const handleSelect = (option) => setSelected(option);

  if (questions.length === 0)
    return <div className="container mt-5 text-center">Loading questions...</div>;

  const q = questions[currentIndex];

  return (
    <div className="container mt-5">
      <div className="card shadow p-4">
        <h4>
          Question {currentIndex + 1} of {questions.length}
        </h4>
        <p className="mt-3 fw-bold">{q.question}</p>

        <div className="list-group">
          {q.options.map((opt, i) => (
            <button
              key={i}
              className={`list-group-item list-group-item-action ${
                selected === opt ? "active" : ""
              }`}
              onClick={() => handleSelect(opt)}
            >
              {opt}
            </button>
          ))}
        </div>

        <div className="d-flex justify-content-between align-items-center mt-3">
          <div>⏱️ Time left: <b>{timer}s</b></div>
          <button className="btn btn-primary" onClick={handleNext}>
            {currentIndex + 1 === questions.length ? "Finish" : "Next"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default Quiz;
