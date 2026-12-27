import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "../styles/Victoire.css"; 
import bgImage from "../assets/background.webp";
import logoTerra from "../assets/logo-terraNumerica.png";
import { fr } from "../i18n/fr";
import { en } from "../i18n/en";
import { formatTime } from "../utils/time";
import { apiUrl, publicUrl } from "../utils/paths";

const Victoire = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // 1. Extraire les données de navigation en premier
  const stateData = location.state || {};
  const pseudo = stateData.pseudo || "Détective";
  //const score = stateData.score || 0;
  const temps = stateData.temps || 0;
  const team = Array.isArray(stateData.players) && stateData.players.length > 0 ? stateData.players : null; // coop
  const language = stateData.language || "fr";

  // 2. Initialiser les traductions
  const t = language === "en" ? en : fr;

  // 3. Déclarer les états (States)
  const [leaderboard, setLeaderboard] = useState([]);
  const [showLeaderboard, setShowLeaderboard] = useState(false);
  const [showCopy, setShowCopy] = useState(true); 
  const [rankingError, setRankingError] = useState(false);

  const datePartie = new Date().toLocaleDateString(language === "en" ? 'en-US' : 'fr-FR', {
    day: '2-digit', month: '2-digit', year: 'numeric'
  });

  const formatChrono = formatTime;

  const fetchLeaderboard = async () => {
    try {
      const response = await fetch(apiUrl("/api/leaderboard"));
      const data = await response.json();
      if (!response.ok || !Array.isArray(data)) throw new Error(`HTTP ${response.status}`);
      setRankingError(false);
      setLeaderboard(data);
      setShowCopy(false);
      setShowLeaderboard(true);
    } catch (error) {
      console.error("Leaderboard error:", error);
      setRankingError(true);
    }
  };

  return (
    <div className="victory-container" style={{ backgroundImage: `url(${bgImage})` }}>
      <div className="overlay"></div>
      
      <div className="top-bar">
        <div className="project-info">
          <h3>{t.projectTitle}</h3>
          <div className="partner-box">
            <span>{t.partner}</span>
            <img src={logoTerra} alt="Terra Numerica" className="terra-logo" />
          </div>
        </div>
        <div className="logos-right">
          <img src={publicUrl("/IUT_black.png")} alt="Logo IUT" className="top-logo" />
        </div>
      </div>

      <div className="victory-content-wrapper">
        <div className="victory-box">
          <h1 className="congrats-title">{t.victory.congrats} {pseudo} !</h1>
          <p className="victory-text">{t.victory.text}</p>

          {/* The team of a cooperative game */}
          {team && (
            <div className="victory-team">
              <h3>{t.victory.team}</h3>
              <p>{team.join(", ")}</p>
            </div>
          )}

          <div className="victory-actions" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <button className="btn-see-classement" onClick={fetchLeaderboard}>{t.victory.seeRanking}</button>
            {rankingError && <p role="alert">{t.victory.rankingError}</p>}
            <button className="btn-see-copy" onClick={() => setShowCopy(true)}>{t.victory.reviewResult}</button>
            <button className="btn-return-home" onClick={() => navigate("/")}>{t.victory.returnHome}</button>
          </div>
        </div>
      </div>

      {/* MODALE RÉSULTATS INDIVIDUELS */}
      {showCopy && (
        <div className="modal-overlay">
          <div className="paper-a4-modal">
            <div className="paper-content">
              <h2 className="paper-title">{t.victory.reviewResult}</h2> 
              <div className="paper-body">
                <h3>{t.victory.resultsTitle}</h3>
                <p>{t.victory.datePartie} : <strong>{datePartie}</strong></p>
                <p>{t.victory.pseudo} : <strong>{pseudo}</strong></p>
                <p>{t.victory.timeRemaining} : <strong>{formatChrono(temps)}</strong></p>
              </div>
            </div>
            <button className="btn-close-paper" onClick={() => setShowCopy(false)}>{t.victory.closeFolder}</button>
          </div>
        </div>
      )}

      {/* MODALE CLASSEMENT GÉNÉRAL */}
      {showLeaderboard && (
        <div className="modal-overlay">
          <div className="paper-a4-modal" style={{ border: '5px solid #28a745' }}>
            <div className="paper-content">
              <h2 className="paper-title" style={{ color: '#28a745' }}>{t.victory.topPlayers}</h2>
              <div className="paper-body">
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                  <thead>
                    <tr style={{ borderBottom: '2px solid #28a745' }}>
                      <th style={{ textAlign: 'left', padding: '8px' }}>{t.victory.rank}</th>
                      <th style={{ textAlign: 'left', padding: '8px' }}>{t.victory.rankPseudo}</th>
                      <th style={{ textAlign: 'left', padding: '8px' }}>{t.victory.time}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {leaderboard.map((player, index) => (
                      <tr key={index} style={{ borderBottom: '1px solid #eee' }}>
                        <td style={{ padding: '8px' }}>#{index + 1}</td>
                        <td style={{ padding: '8px' }}>{player.pseudo}</td>
                        <td style={{ padding: '8px' }}>{formatChrono(player.temps_secondes)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <button className="btn-close-paper" onClick={() => setShowLeaderboard(false)}>{t.victory.quitRanking}</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Victoire;