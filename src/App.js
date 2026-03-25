import React, { useState, useEffect } from "react";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";
import Navbar from "./components/Navbar";
function App() {

  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const storedLogin = localStorage.getItem("isLoggedIn");

    if(storedLogin === "true"){
      setIsLoggedIn(true);
    }
  }, []);

 return (
  <div>

    <Navbar 
      isLoggedIn={isLoggedIn} 
      setIsLoggedIn={setIsLoggedIn} 
    />

    {isLoggedIn ? 
      <Dashboard setIsLoggedIn={setIsLoggedIn}/> 
      : 
      <Login setIsLoggedIn={setIsLoggedIn} />
    }

  </div>
);
}

export default App;