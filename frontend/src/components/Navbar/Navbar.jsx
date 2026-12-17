import "./Navbar.css";
import logo from "../../assets/dumbbell.svg";
import { Link } from "react-router"

function Navbar() {
  return (
    <div className="navbarContainer">
      <div className="title">
        <img src={logo} />

        <h1 className="title">RepLog</h1>
      </div>

      <div className="options">
        <Link to="/" className="nav">
          Workouts
        </Link>
        <Link to="/exercises" className="nav">
          Exercises
        </Link>
        <Link to="/" className="nav">
          Progress
        </Link>
      </div>
      <div className="login">
        <Link to="/" className="nav">
          Login
        </Link>
      </div>
    </div>
  );
}

export default Navbar;

//https://fitbod.me/ and strong.app for references
