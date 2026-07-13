import { useState, useEffect } from "react";
import "./PredictionsSection.css";
import { getRandomPrediction } from "../../services/predictionsAPI";

export default function PredictionsSection() {
  const [prediction, setPrediction] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isRevealed, setIsRevealed] = useState(false);
  const [isFlipped, setIsFlipped] = useState(false);
  const [error, setError] = useState("");
  const [imageLoaded, setImageLoaded] = useState(false);
  const [isCardVisible, setIsCardVisible] = useState(false);

  useEffect(() => {
    if (prediction && !isLoading) {
      const timer = setTimeout(() => {
        setIsCardVisible(true);
      }, 300);
      return () => clearTimeout(timer);
    } else {
      setIsCardVisible(false);
    }
  }, [prediction, isLoading]);

  const handleDrawCard = async () => {
    setImageLoaded(false);
    setIsLoading(true);
    setIsFlipped(false);
    setError("");
    setPrediction(null);
    setIsRevealed(true);
    setIsCardVisible(false);

    try {
      await new Promise((resolve) => setTimeout(resolve, 2000));
      const data = await getRandomPrediction();
      setPrediction(data);
    } catch (err) {
      setError("Failed to load the prediction. Please try again.");
      console.error("Prediction error:", err);
    } finally {
      setIsLoading(false);
    }
  };

  const imageUrl = prediction?.image
    ? prediction.image.startsWith("http")
      ? prediction.image
      : `https://predictionsapi.onrender.com${prediction.image}`
    : "";

  return (
    <section className="predictions-section">
      <div className="predictions-layout">
        <div className="deck-panel">
          <h2>Draw your fate</h2>
          <p>Tap the deck and let a card reveal what the future holds.</p>
          <button
            className="deck-button"
            onClick={handleDrawCard}
            disabled={isLoading}
          >
            <div className="deck-stack" aria-hidden="true">
              <div className="deck-card deck-card-1" />
              <div className="deck-card deck-card-2" />
              <div className="deck-card deck-card-3" />
            </div>
            <span>{isLoading ? "Reading..." : "Draw card"}</span>
          </button>
        </div>

        <div className="card-stage">
          <div className={`card-wrapper ${isRevealed ? "revealed" : ""}`}>
            <div
              className={`prediction-card 
                ${isLoading ? "loading" : ""} 
                ${isFlipped && prediction ? "flipped" : ""}
                ${isCardVisible && prediction ? "card-visible" : ""}
              `}
              onClick={() => prediction && setIsFlipped((prev) => !prev)}
            >
              <div className="card-face card-front">
                {prediction ? (
                  <>
                    <div
                      className={`image-wrapper ${imageLoaded ? "loaded" : ""}`}
                    >
                      {!imageLoaded && (
                        <div className="image-loader">
                          <div className="loader-circle"></div>
                        </div>
                      )}
                      <img
                        src={imageUrl}
                        alt={prediction.title || "Prediction card"}
                        onLoad={() => setImageLoaded(true)}
                        onError={() => setImageLoaded(true)}
                      />
                      <div className="card-overlay">
                        <h3>{prediction.title}</h3>
                        <p className="card-type">{prediction.type}</p>
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="card-placeholder">
                    <span>✦</span>
                    <p>{error || "Your card will appear here"}</p>
                  </div>
                )}
              </div>

              <div className="card-face card-back">
                {prediction ? (
                  <>
                    <h3 className="back-title">{prediction.type}</h3>
                    <p className="back-text">{prediction.text}</p>
                  </>
                ) : (
                  <p className="back-placeholder">
                    {error || "Draw a card to see the future."}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
