import { useState } from "react";
import { register } from "../api/auth";

export default function Register() {
  const [form, setForm] = useState({ username: "", email: "", password: "" });

  const submit = async () => {
    await register(form);
    alert("Registered!");
  };

  return (
    <div>
      <h1>Register</h1>
      <input placeholder="Username" onChange={e => setForm({ ...form, username: e.target.value })}/>
      <input placeholder="Email" onChange={e => setForm({ ...form, email: e.target.value })}/>
      <input type="password" placeholder="Password" onChange={e => setForm({ ...form, password: e.target.value })}/>
      <button onClick={submit}>Register</button>
    </div>
  );
}
