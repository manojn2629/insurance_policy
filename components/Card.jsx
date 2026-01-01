export default function Card({ title, value }) {
  return (
    <div style={{
      border: "1px solid #ccc",
      padding: "15px",
      borderRadius: "8px",
      margin: "10px",
      width: "250px"
    }}>
      <h4>{title}</h4>
      <p>{value}</p>
    </div>
  );
}
