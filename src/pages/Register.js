import { useState } from "react";
import API from "../api";

function Register() {
  const [data, setData] = useState({ name: "", email: "", password: "" });

  const handleRegister = async () => {
    await API.post("/auth/register", data);
    alert("Registered Successfully");
    window.location = "/";
  };

  return (
    <div>
      <h2>Register</h2>
      <input placeholder="Name"
        onChange={e => setData({...data, name: e.target.value})} />
      <input placeholder="Email"
        onChange={e => setData({...data, email: e.target.value})} />
      <input placeholder="Password"
        onChange={e => setData({...data, password: e.target.value})} />

      <button onClick={handleRegister}>Register</button>
    </div>
  );
}

export default Register;