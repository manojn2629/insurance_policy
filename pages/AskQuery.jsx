import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AskQuery() {
  const [question, setQuestion] = useState("");
  const navigate = useNavigate();

  const submit = () => {
    localStorage.setItem("query", question);
    navigate("/response");
  };

  return (
    <div>
      <h2>Ask a Question</h2>
      <textarea onChange={(e) => setQuestion(e.target.value)} />
      <button onClick={submit}>Submit</button>
    </div>
  );
}
