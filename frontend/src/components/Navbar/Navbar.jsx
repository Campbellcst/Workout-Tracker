import "./Navbar.css";
import logo from "../../assets/dumbbell.svg";
import { Link } from "react-router";
import { useState } from "react";

function Navbar({ isLoggedIn, setIsLoggedIn, username }) {
  const [dropdownOpen, setDropdownOpen] = useState(false);

  async function handleLogout() {
    try {
      const response = await fetch("http://localhost:3000/login/logout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
      });
      if (!response.ok) {
        throw new Error("Logout failed");
      }
      setIsLoggedIn(false);
      setDropdownOpen(false);
    } catch (err) {
      console.error("There was an error logging out: ", err);
    }
  }

  async function handleDropdown() {
    setDropdownOpen(!dropdownOpen);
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
        {!isLoggedIn && (
          <Link to="/login" className="nav">
            Login
          </Link>
        )}

        {isLoggedIn && (
          <div className="userDropdown" className="nav">
            <button className="userButton" onClick={handleDropdown}>
              Hey, {username}!
            </button>

            {dropdownOpen && (
              <div className="dropdownMenu">
                <Link to="/profile" onClick={() => setDropdownOpen(false)}>
                  Profile
                </Link>

                <button onClick={handleLogout}>Logout</button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default Navbar;
