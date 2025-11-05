import React, { useState } from "react";
import API from "../api";

function Admin({ user }) {
  const [question, setQuestion] = useState("");
  const [options, setOptions] = useState(["", "", "", ""]);
  const [correctAnswer, setCorrectAnswer] = useState("");
  const [message, setMessage] = useState("");

  const handleOptionChange = (index, value) => {
    const newOptions = [...options];
    newOptions[index] = value;
    setOptions(newOptions);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      await API.post(
        "/questions/add",
        { question, options, correctAnswer },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setMessage("✅ Question added successfully!");
      setQuestion("");
      setOptions(["", "", "", ""]);
      setCorrectAnswer("");
    } catch (err) {
      setMessage("❌ Failed to add question. Make sure you are an admin.");
      console.error(err);
    }
  };

  return (
    <div className="container mt-5" style={{ maxWidth: "700px" }}>
      <h3 className="text-center mb-4">Admin Panel - Add Question</h3>
      {message && <div className="alert alert-info">{message}</div>}
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Question</label>
          <input
            type="text"
            className="form-control"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            required
          />
        </div>

        {options.map((opt, index) => (
          <div className="mb-3" key={index}>
            <label className="form-label">Option {index + 1}</label>
            <input
              type="text"
              className="form-control"
              value={opt}
              onChange={(e) => handleOptionChange(index, e.target.value)}
              required
            />
          </div>
        ))}

        <div className="mb-3">
          <label className="form-label">Correct Answer</label>
          <input
            type="text"
            className="form-control"
            value={correctAnswer}
            onChange={(e) => setCorrectAnswer(e.target.value)}
            required
          />
        </div>

        <button type="submit" className="btn btn-success w-100">
          Add Question
        </button>
      </form>
    </div>
  );
}

export default Admin;
