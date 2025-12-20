import { Link } from "react-router-dom";
import "./FirstAidCommon.css";

export default function AidTemplate({ title, steps, accent = "" }) {
  return (
    <div className={`aid-container ${accent}`}>
      <Link to="/" className="aid-back">⬅ Back</Link>

      <h1 className="aid-title">{title}</h1>

      <div className="aid-warning">
        Follow these steps only until professional medical help arrives.
      </div>

      <ul className="aid-steps">
        {steps.map((step, index) => (
          <li key={index} className="aid-step">
            <span>{index + 1}</span>
            <p>{step}</p>
          </li>
        ))}
      </ul>

      <div className="aid-emergency-btn">
        <a href="tel:112">🚑 Call Emergency</a>
      </div>
    </div>
  );
}
