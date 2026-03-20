import React from "react";
import { navigateTo } from "../utils/router";

function CTA() {
  return (
    <section className="section">
      <div className="journey-card cta-card">
        <p className="eyebrow">Ready to try it</p>
        <h3>Create an account and open the tools dashboard</h3>
        <p>
          The current version uses local storage for login so the prototype can
          work without a backend.
        </p>
        <div className="hero-actions">
          <button onClick={() => navigateTo("/signup")}>Create account</button>
          <button className="secondary" onClick={() => navigateTo("/login")}>
            Login
          </button>
        </div>
      </div>
    </section>
  );
}

export default CTA;
