import "./Navbar.css";
import logo from "../../assets/dumbbell.svg";
import { Link } from "react-router";

function Navbar() {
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
