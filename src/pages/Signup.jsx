import React, { useState } from "react";
import { signupUser } from "../utils/auth";
import { navigateTo } from "../utils/router";

const initialForm = {
  name: "",
  email: "",
  company: "",
};

function Signup() {
  const [formData, setFormData] = useState(initialForm);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    signupUser(formData);
    navigateTo("/dashboard");
  };

  return (
    <section className="auth-wrap">
      <form className="auth-card" onSubmit={handleSubmit}>
        <p className="eyebrow">Signup</p>
        <h2>Create a simple local account</h2>

        <label className="form-field">
          <span>Name</span>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Your name"
            required
          />
        </label>

        <label className="form-field">
          <span>Email</span>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="name@company.com"
            required
          />
        </label>

        <label className="form-field">
          <span>Company or role</span>
          <input
            type="text"
            name="company"
            value={formData.company}
            onChange={handleChange}
            placeholder="HR team, student, recruiter..."
            required
          />
        </label>

        <button type="submit">Create account</button>
      </form>
    </section>
  );
}

export default Signup;
