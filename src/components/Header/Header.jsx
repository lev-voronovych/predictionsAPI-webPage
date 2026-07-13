import "./Header.css";

export default function Header() {
  return (
    <header className="header">
      <div className="stars" aria-hidden="true">
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
      </div>

      <div className="title-shell">
        <h1>✨ Predictions ✨</h1>
        <p>Discover what fate has prepared for you...</p>
      </div>
    </header>
  );
}
