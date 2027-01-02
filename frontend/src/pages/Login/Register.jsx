import "./Login.css";
import { useState } from "react";

function Register() {
  const [username, setUsername] = useState("");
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
      const response = await fetch("http://localhost:3000/login/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: username,
          user_password: password,
        }),
      });
      if (!response.ok) {
        throw new Error("Failed to register user");
      }
      alert("User Registered!");
    } catch (err) {
      console.error(err);
    }
  }

  return (
    <>
      <div className="loginPageContainer">
        <form className="loginContainer" onSubmit={handleSubmit}>
          <h1>Register</h1>
          <label htmlFor="username">Username:</label>
          <input
            type="text"
            name="username"
            value={username}
            onChange={handleUsername}
            minLength={3}
            maxLength={20}
            pattern="[A-Za-z0-9_]+"
            required
          />
          <label htmlFor="password">Password: </label>
          <input
            type="text"
            name="password"
            value={password}
            onChange={handlePassword}
            minLength={8}
            required
          />
          <input type="submit" value="Create Account" />
        </form>
      </div>
    </>
  );
}

export default Register;
