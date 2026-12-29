import Navbar from "../components/Navbar/Navbar";
import "./Login.css";
import { useState } from "react";
import { Link } from "react-router";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  function handleUsername(e) {
    setUsername(e.target.value);
    console.log(username);
  }

  function handlePassword(e) {
    setPassword(e.target.value);
    console.log(password);
  }

  return (
    <>
      <Navbar />
      <div className="loginPageContainer">
        <form className="loginContainer">
          <h1>Login</h1>
          <label htmlFor="username">Username:</label>
          <input
            type="text"
            name="username"
            value={username}
            onChange={handleUsername}
          />
          <label htmlFor="password">Password: </label>
          <input
            type="text"
            name="password"
            value={password}
            onChange={handlePassword}
          />
          <input type="submit" value="login" />
          <p>No account?</p>
          <Link to="/login/register" className="register">Register</Link>
        </form>
      </div>
    </>
  );
}

export default Login;
