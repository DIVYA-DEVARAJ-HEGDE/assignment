import { useState } from "react";
import API from "../api";

function Login() {
  const [data, setData] = useState({ email: "", password: "" });
  const [show, setShow] = useState(false);

  const handleLogin = async () => {
    const res = await API.post("/auth/login", data);
    localStorage.setItem("token", res.data.token);
    window.location = "/dashboard";
  };

  return (
    <div>
      <h2>Login</h2>

      <input
        placeholder="Email"
        onChange={e => setData({...data, email: e.target.value})}
      />

      <input
        type={show ? "text" : "password"}
        placeholder="Password"
        onChange={e => setData({...data, password: e.target.value})}
      />

      <button onClick={() => setShow(!show)}>
        👁 {show ? "Hide" : "Show"}
      </button>

      <button onClick={handleLogin}>Login</button>

      <p onClick={() => window.location="/register"}>Register</p>
    </div>
  );
}

export default Login;