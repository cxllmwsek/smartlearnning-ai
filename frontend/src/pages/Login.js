import { useState } from "react";
import { login } from "../api/auth";

export default function Login() {
  const [form, setForm] = useState({ username: "", password: "" });

  const submit = async () => {
    await login(form);
    alert("Login success!");
    window.location.href = "/courses";
  };

  return (
    <div>
      <h1>Login</h1>
      <input placeholder="Username" onChange={e => setForm({ ...form, username: e.target.value })}/>
      <input type="password" placeholder="Password" onChange={e => setForm({ ...form, password: e.target.value })}/>
      <button onClick={submit}>Login</button>
    </div>
  );
}
