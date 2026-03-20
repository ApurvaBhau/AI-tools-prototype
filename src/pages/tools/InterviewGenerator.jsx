import React, { useState } from "react";

function makeQuestions(role, focus) {
  return [
    `Tell us about a project where you worked as a ${role}.`,
    `How do you handle difficult situations related to ${focus}?`,
    `What would be your first 30 days plan in this ${role} role?`,
    `How do you measure success in your work?`,
  ];
}

function InterviewGenerator() {
  const [role, setRole] = useState("");
  const [focus, setFocus] = useState("");
  const [questions, setQuestions] = useState([]);

  const handleSubmit = (event) => {
    event.preventDefault();
    setQuestions(makeQuestions(role, focus));
  };

  return (
    <section className="section">
      <div className="section-head">
        <div>
          <p className="eyebrow">Interview Generator</p>
          <h2>Prepare questions before the interview starts</h2>
        </div>
      </div>

      <div className="detail-layout">
        <form className="detail-card tool-form" onSubmit={handleSubmit}>
          <label className="form-field">
            <span>Role</span>
            <input
              type="text"
              value={role}
              onChange={(event) => setRole(event.target.value)}
              placeholder="HR Executive"
              required
            />
          </label>

          <label className="form-field">
            <span>Focus area</span>
            <input
              type="text"
              value={focus}
              onChange={(event) => setFocus(event.target.value)}
              placeholder="candidate communication"
              required
            />
          </label>

          <button type="submit">Generate questions</button>
        </form>

        <div className="detail-card">
          <h3>Question list</h3>
          {questions.length > 0 ? (
            <ul>
              {questions.map((question) => (
                <li key={question}>{question}</li>
              ))}
            </ul>
          ) : (
            <p>Choose a role and focus area to generate interview questions.</p>
          )}
        </div>
      </div>
    </section>
  );
}

export default InterviewGenerator;
