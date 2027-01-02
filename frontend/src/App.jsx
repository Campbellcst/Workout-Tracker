// import { useState } from 'react'
import "./index.css";
import Navbar from "./components/Navbar/Navbar";
import { Outlet } from "react-router";
import { useState } from "react";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState("");
  

  return (
    <>
      <Navbar isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} username={username}/>
      <Outlet context={{isLoggedIn, setIsLoggedIn, username, setUsername}}/>
    </>
  );
}

export default App;

////https://fitbod.me/ and strong.app -- references
//https://wger.de/en/software/features -- reference
//wger.de/api/v2/ -- api