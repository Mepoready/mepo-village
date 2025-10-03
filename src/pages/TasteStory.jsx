import { Link } from "react-router-dom";

export default function TasteStory() {
  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      <h2>Bienvenue dans TasteStory 🍲</h2>
      <p>Un lieu où chaque plat raconte une histoire.</p>
      <br />
      <Link to="/" style={{ color: "blue", textDecoration: "underline" }}>
        ← Retour au Village
      </Link>
    </div>
  );
}
