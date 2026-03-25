import React, { useState } from "react";

function Login({ setIsLoggedIn }) {

  const [username,setUsername] = useState("");
  const [password,setPassword] = useState("");

  const handleSubmit = (event)=>{
    event.preventDefault();

    if(username === "durgeshadmin" && password === "12345"){
  localStorage.setItem("isLoggedIn","true");
  setIsLoggedIn(true);
    }
    else{
      alert("Invalid Username or Password");
    }
  }

  return (
  <div className="container d-flex justify-content-center align-items-center" style={{height:"80vh"}}>

    <div className="card shadow-lg p-4" style={{width:"400px", borderRadius:"12px"}}>

      <h3 className="text-center mb-4">Welcome Back 👋</h3>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          className="form-control mb-3"
          placeholder="Username"
          value={username}
          onChange={(e)=>setUsername(e.target.value)}
        />

        <input
          type="password"
          className="form-control mb-3"
          placeholder="Password"
          value={password}
          onChange={(e)=>setPassword(e.target.value)}
        />

        <button className="btn btn-primary w-100">
          Login
        </button>

      </form>

    </div>

  </div>
);
}

export default Login;

// cd login-app
// npm start
// id-durgeshadmin
// pass-12345