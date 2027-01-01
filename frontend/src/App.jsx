// import { useState } from 'react'
import "./index.css";
import Navbar from "./components/Navbar/Navbar";
import { Outlet } from "react-router";
import { useState } from "react";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  return (
    <>
      <Navbar isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn}/>
      <Outlet context={{isLoggedIn, setIsLoggedIn}}/>
    </>
  );
}

export default App;

////https://fitbod.me/ and strong.app -- references
//https://wger.de/en/software/features -- reference
//wger.de/api/v2/ -- api