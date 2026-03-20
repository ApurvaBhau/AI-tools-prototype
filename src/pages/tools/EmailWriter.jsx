import React, { useState } from "react";

function buildEmail(tone, topic, receiver) {
  return `Hello ${receiver},

I hope you are doing well.

I am writing this email regarding ${topic}. I wanted to share the update in a ${tone.toLowerCase()} and clear way so the next steps are easy to understand.

Please let me know if you would like to discuss this in more detail.

Best regards,
Your Name`;
}

function EmailWriter() {
  const [receiver, setReceiver] = useState("");
  const [topic, setTopic] = useState("");
  const [tone, setTone] = useState("Professional");
  const [email, setEmail] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    setEmail(buildEmail(tone, topic, receiver));
  };

  return (
    <section className="section">
      <div className="section-head">
        <div>
          <p className="eyebrow">Email Writer</p>
          <h2>Draft a useful email in seconds</h2>
        </div>
      </div>

      <div className="detail-layout">
        <form className="detail-card tool-form" onSubmit={handleSubmit}>
          <label className="form-field">
            <span>Receiver</span>
            <input
              type="text"
              value={receiver}
              onChange={(event) => setReceiver(event.target.value)}
              placeholder="Hiring Manager"
              required
            />
          </label>

          <label className="form-field">
            <span>Topic</span>
            <input
              type="text"
              value={topic}
              onChange={(event) => setTopic(event.target.value)}
              placeholder="interview feedback"
              required
            />
          </label>

          <label className="form-field">
            <span>Tone</span>
            <select value={tone} onChange={(event) => setTone(event.target.value)}>
              <option>Professional</option>
              <option>Friendly</option>
              <option>Formal</option>
            </select>
          </label>

          <button type="submit">Write email</button>
        </form>

        <div className="detail-card">
          <h3>Email draft</h3>
          <pre className="email-output">
            {email || "Complete the form to generate an email draft."}
          </pre>
        </div>
      </div>
    </section>
  );
}

export default EmailWriter;
