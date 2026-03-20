import React from "react";
import { navigateTo } from "../utils/router";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-copy">
        <p className="eyebrow">Smart AI workspace</p>
        <h2>Useful AI tools for HR teams and personal work.</h2>
        <p className="hero-text">
          This prototype brings together resume analysis, job description
          writing, interview planning, and email drafting in one simple product.
        </p>

        <div className="hero-actions">
          <button onClick={() => navigateTo("/signup")}>Get started</button>
          <button className="secondary" onClick={() => navigateTo("/login")}>
            Open dashboard
          </button>
        </div>
      </div>

      <div className="hero-panel">
        <h3>Inside the platform</h3>
        <ul>
          <li>Resume review for recruiters</li>
          <li>Fast JD drafts for hiring teams</li>
          <li>Role-based interview questions</li>
          <li>Professional email writing for daily work</li>
        </ul>
      </div>
    </section>
  );
}

export default Hero;
