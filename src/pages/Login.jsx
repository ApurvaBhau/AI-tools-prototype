import React, { useState } from "react";
import { loginUser } from "../utils/auth";
import { navigateTo } from "../utils/router";

function Login() {
  const [formData, setFormData] = useState({
    email: "",
  });
  const [error, setError] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const result = loginUser(formData);

    if (!result.ok) {
      setError(result.message);
      return;
    }

    setError("");
    navigateTo("/dashboard");
  };

  return (
    <section className="auth-wrap">
      <form className="auth-card" onSubmit={handleSubmit}>
        <p className="eyebrow">Login</p>
        <h2>Open your dashboard</h2>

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

        {error && <p className="form-error">{error}</p>}

        <button type="submit">Login</button>
        <button
          type="button"
          className="secondary"
          onClick={() => navigateTo("/signup")}
        >
          Create account
        </button>
      </form>
    </section>
  );
}

export default Login;
