// import { useState } from 'react'
import "./index.css";
import Navbar from "./components/Navbar/Navbar";
import { Outlet } from "react-router";

function App() {
  return (
    <>
      <Navbar />
      <Outlet />
    </>
  );
}

export default App;

////https://fitbod.me/ and strong.app -- references
//https://wger.de/en/software/features -- reference
//wger.de/api/v2/ -- api