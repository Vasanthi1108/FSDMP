import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

function Register(){

  const [name,setName] = useState("");
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");

  const navigate = useNavigate();

  const handleRegister = async (e) => {

    e.preventDefault();

    try{

      await axios.post("http://localhost:5000/api/users/register",{
        name,
        email,
        password
      });

      alert("User Registered Successfully");

      navigate("/");   // go to Login page

    }catch(err){
      alert(err.response?.data?.message || "Registration failed");
    }

  }

  return(

    <div className="auth-container">
      <div className="card">
        <h2 className="text-center mb-4">Create Account</h2>

        <form onSubmit={handleRegister}>
          <div className="form-group">
            <label>Full Name</label>
            <input
              type="text"
              placeholder="Enter your name"
              onChange={(e)=>setName(e.target.value)}
              required
            />
          </div>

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
              placeholder="Create a password"
              onChange={(e)=>setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn btn-primary mt-2">Register</button>
        </form>

        <div className="text-center mt-4">
          <p className="text-muted" style={{marginBottom: '0.5rem'}}>Already have an account?</p>
          <Link to="/" style={{textDecoration: 'none'}}>
            <button className="btn btn-secondary">Login Here</button>
          </Link>
        </div>
      </div>
    </div>

  )
}

export default Register;