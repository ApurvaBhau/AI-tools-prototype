import React from "react";
import { navigateTo } from "../utils/router";

function ToolCard({ title, text, path, tag }) {
  return (
    <article className="tool-card">
      <div className="tool-card-top">
        <span className="pill">{tag}</span>
        <h4>{title}</h4>
      </div>

      <p>{text}</p>

      <button onClick={() => navigateTo(path)}>Open tool</button>
    </article>
  );
}

export default ToolCard;
