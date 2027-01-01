import "./Navbar.css";
import logo from "../../assets/dumbbell.svg";
import { Link } from "react-router";
// import { useState } from "react";

function Navbar({ isLoggedIn, setIsLoggedIn }) {
  
  async function handleLogout() {
    try {
      const response = await fetch("http://localhost:3000/login/logout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include"
      });
      if (!response.ok) {
        throw new Error("Logout failed");
      }
      setIsLoggedIn(false);
    } catch (err) {
      console.error("There was an error logging out: ", err);
    }
  }


  return (
    <div className="navbarContainer">
      <div className="title">
        <Link to="/" className="title">
          <img src={logo} />
          <h1 className="title">RepLog</h1>
        </Link>
      </div>

      <div className="options">
        {/* <Link to="/workouts" className="nav">
          Workouts
        </Link> */}
        <Link to="/exercises" className="nav">
          Exercises
        </Link>
        {/* <Link to="/progress" className="nav">
          Progress
        </Link> */}
        <Link to="/log" className="nav">
          Log
        </Link>{" "}
        {isLoggedIn === false && (
          <Link to="/login" className="nav">
            Login
          </Link>
        )}
        {isLoggedIn === true && (
          <Link to="/login" className="nav" onClick={handleLogout}>
            Logout
          </Link>
        )}
      </div>
    </div>
  );
}

export default Navbar;
