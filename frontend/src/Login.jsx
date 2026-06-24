import { useState } from "react";
import axios from "axios";

function Login() {
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");

  const login = async () => {
    const res = await axios.post(
      "http://127.0.0.1:8000/api/login/",
      {
        username: user,
        password: pass,
      }
    );

    alert(res.data.message);
  };

  const logout = async () => {
    const res = await axios.get(
      "http://127.0.0.1:8000/api/logout/"
    );

    alert(res.data.message);
  };

  return (
    <>
      <h3>Login</h3>

      <input
        className="form-control mb-2"
        placeholder="Username"
        onChange={(e) => setUser(e.target.value)}
      />

      <input
        type="password"
        className="form-control mb-2"
        placeholder="Password"
        onChange={(e) => setPass(e.target.value)}
      />

      <button
        className="btn btn-primary me-2"
        onClick={login}
      >
        Login
      </button>

      <button
        className="btn btn-danger"
        onClick={logout}
      >
        Logout
      </button>
    </>
  );
}

export default Login;