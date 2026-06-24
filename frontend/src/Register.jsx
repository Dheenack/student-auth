import { useState } from "react";
import axios from "axios";

function Register() {
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");

  const register = async () => {
    const res = await axios.post(
      "http://127.0.0.1:8000/api/register/",
      {
        username: user,
        password: pass,
      }
    );

    alert(res.data.message);
  };

  return (
    <>
      <h3>Register</h3>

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
        className="btn btn-success"
        onClick={register}
      >
        Register
      </button>
    </>
  );
}

export default Register;