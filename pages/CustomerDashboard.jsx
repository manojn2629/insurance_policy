import { useNavigate } from "react-router-dom";

export default function CustomerDashboard() {
  const nav = useNavigate();

  return (
    <div>
      <h2>Customer Dashboard</h2>
      <button onClick={() => nav("/ask")}>Ask a Question</button>
      <button onClick={() => nav("/compare")}>Compare Policies</button>
    </div>
  );
}
