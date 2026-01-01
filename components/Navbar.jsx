import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={{ padding: "15px", background: "#1e3a8a", color: "#fff" }}>
      <h3>Insurance AI</h3>
      <div style={{ marginTop: "10px" }}>
        <Link to="/customer" style={{ color: "#fff", marginRight: "15px" }}>Dashboard</Link>
        <Link to="/ask" style={{ color: "#fff", marginRight: "15px" }}>Ask</Link>
        <Link to="/admin" style={{ color: "#fff" }}>Admin</Link>
      </div>
    </nav>
  );
}
