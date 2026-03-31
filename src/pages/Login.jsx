import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

function Login(){

  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = async (e) => {

    e.preventDefault();

    try{

      await axios.post("http://localhost:5000/api/users/login",{
        email,
        password
      });

      alert("Login successful");

      navigate("/dashboard");

    }catch(err){

      alert("Login failed");

    }

  }

  return(

    <div className="auth-container">
      <div className="card">
        <h2 className="text-center mb-4">Welcome Back</h2>

        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              placeholder="Enter your email"
              onChange={(e)=>setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              onChange={(e)=>setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn btn-primary mt-2">Login</button>
        </form>

        <div className="text-center mt-4">
          <p className="text-muted" style={{marginBottom: '0.5rem'}}>Don't have an account?</p>
          <Link to="/register" style={{textDecoration: 'none'}}>
            <button className="btn btn-secondary">Create Account</button>
          </Link>
        </div>
      </div>
    </div>

  )
}

export default Login;