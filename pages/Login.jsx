import { useState } from "react";

export default function Login() {
  const [role, setRole] = useState("");

  const login = () => {
    if (role === "admin") window.location = "/admin";
    else window.location = "/customer";
  };

  return (
    <div className="container">
      <h2>Insurance AI Portal</h2>

      <select onChange={e => setRole(e.target.value)}>
        <option>Select Role</option>
        <option value="customer">Customer</option>
        <option value="admin">Admin</option>
      </select>

      <input placeholder="Email" />
      <input type="password" placeholder="Password" />

      <button onClick={login}>Login</button>
    </div>
  );
}
