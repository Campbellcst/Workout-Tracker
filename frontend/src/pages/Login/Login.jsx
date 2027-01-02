import "./Login.css";
import { useState } from "react";
import { Link } from "react-router";
import { useOutletContext } from "react-router";

function Login() {
  const { setIsLoggedIn } = useOutletContext();

  const { username, setUsername } = useOutletContext();
  const [password, setPassword] = useState("");

  function handleUsername(e) {
    setUsername(e.target.value);
  }

  function handlePassword(e) {
    setPassword(e.target.value);
  }

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:3000/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({ username: username, user_password: password }),
      });

      if (!response.ok) {
        alert("Login failed");
        throw new Error("Login failed");
      }
      alert("Login Successful!");
      setIsLoggedIn(true)
    } catch (err) {
      console.log(err);
    }
  }

  return (
    <>
      <div className="loginPageContainer">
        <form className="loginContainer" onSubmit={handleSubmit}>
          <h1>Login</h1>
          <label htmlFor="username">Username:</label>
          <input
            type="text"
            name="username"
            id="username"            
            value={username}
            onChange={handleUsername}
          />
          <label htmlFor="password">Password: </label>
          <input
            type="password"
            name="password"
            id="password"
            value={password}
            onChange={handlePassword}
          />
          <input type="submit" value="login" />
          <p>No account?</p>
          <Link to="/login/register" className="register">
            Register
          </Link>
        </form>
      </div>
    </>
  );
}

export default Login;
