import { useState } from "react";
import "./Footer.css";
import { getRandomPrediction } from "../../services/predictionsAPI";

export default function Footer() {
  const [isOpen, setIsOpen] = useState(false);
  const [prediction, setPrediction] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleOrbClick = async () => {
    if (isOpen) {
      setIsOpen(false);
      setPrediction(null);
      return;
    }

    setIsOpen(true);
    setIsLoading(true);
    setError("");

    try {
      const data = await getRandomPrediction();
      setPrediction(data);
    } catch (err) {
      setError("Failed to load prediction. Try again.");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-decoration">✦</div>
        <p className="footer-text">
          May the stars guide your path — and may your future be kind.
        </p>
        <div className="footer-decoration">✦</div>
      </div>

      {/* Контейнер для шару та передбачення */}
      <div className="orb-wrapper">
        <div className="orb-panel">
          {/* Контент передбачення */}
          {isOpen && (
            <div className="prediction-popup">
              {isLoading ? (
                <div className="popup-loader">
                  <div className="loader-ring"></div>
                  <span>Reading the stars...</span>
                </div>
              ) : error ? (
                <p className="popup-error">{error}</p>
              ) : prediction ? (
                <div className="popup-content">
                  <p className="popup-text">{prediction.text}</p>
                </div>
              ) : null}
            </div>
          )}

          {/* Магічний шар */}
          <div
            className={`magic-orb ${isOpen ? "active" : ""}`}
            onClick={handleOrbClick}
          >
            <span className="orb-star">✦</span>
            <div className="orb-glow"></div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <span className="footer-year">✦ 2026 ✦</span>
      </div>
    </footer>
  );
}
