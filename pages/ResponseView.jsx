export default function ResponseView() {
  const q = localStorage.getItem("query");

  return (
    <div>
      <h2>AI Response</h2>
      <p><b>Question:</b> {q}</p>
      <p><b>Answer:</b> Coverage includes hospitalization. Excludes cosmetic procedures.</p>
      <p><b>Confidence:</b> High</p>
    </div>
  );
}
