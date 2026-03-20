import React, { useState } from "react";

const sampleResult = {
  score: 82,
  summary:
    "Good frontend profile with strong React experience, but the resume should mention testing and team leadership more clearly.",
  strengths: [
    "React and JavaScript are highlighted well",
    "Project work is easy to scan",
    "Design collaboration is mentioned",
  ],
  gaps: [
    "No testing tools listed",
    "Leadership examples are limited",
    "Resume summary can be shorter",
  ],
};

function ResumeAnalyzer() {
  const [candidateName, setCandidateName] = useState("");
  const [jobTitle, setJobTitle] = useState("");
  const [showResult, setShowResult] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    setShowResult(true);
  };

  return (
    <section className="section">
      <div className="section-head">
        <div>
          <p className="eyebrow">Resume Analyzer</p>
          <h2>Review resume fit in a simple way</h2>
        </div>
      </div>

      <div className="detail-layout">
        <form className="detail-card tool-form" onSubmit={handleSubmit}>
          <label className="form-field">
            <span>Candidate name</span>
            <input
              type="text"
              value={candidateName}
              onChange={(event) => setCandidateName(event.target.value)}
              placeholder="Priya Sharma"
              required
            />
          </label>

          <label className="form-field">
            <span>Role</span>
            <input
              type="text"
              value={jobTitle}
              onChange={(event) => setJobTitle(event.target.value)}
              placeholder="Frontend Developer"
              required
            />
          </label>

          <button type="submit">Analyze resume</button>
        </form>

        <div className="detail-card">
          <h3>Sample output</h3>
          {showResult ? (
            <>
              <p>
                <strong>{candidateName}</strong> for <strong>{jobTitle}</strong>
              </p>
              <p>Match score: {sampleResult.score}%</p>
              <p>{sampleResult.summary}</p>
              <h4>Strengths</h4>
              <ul>
                {sampleResult.strengths.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <h4>Missing points</h4>
              <ul>
                {sampleResult.gaps.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </>
          ) : (
            <p>Fill the form and click analyze to view the result.</p>
          )}
        </div>
      </div>
    </section>
  );
}

export default ResumeAnalyzer;
