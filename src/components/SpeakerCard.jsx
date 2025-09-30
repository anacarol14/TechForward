import React, { useState } from "react";
import "../App.css";

export default function SpeakerCard({ name, title, imageUrl, bio }) {
  const [showDetails, setShowDetails] = useState(false);

  return (
    <div className="speaker-card">
      <img src={imageUrl} alt={name} className="speaker-img" />
      <h3 className="speaker-name">{name}</h3>
      <p className="speaker-title">{title}</p>

      <button
        onClick={() => setShowDetails(!showDetails)}
        className="speaker-btn"
      >
        {showDetails ? "Esconder Detalhes" : "Ver Detalhes"}
      </button>

      {showDetails && <p className="speaker-bio">{bio}</p>}
    </div>
  );
}