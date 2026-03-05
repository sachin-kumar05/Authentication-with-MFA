import { useState } from 'react'
import './login.css'
import { useNavigate } from 'react-router-dom'
import API from '../api/axios'

function Login() {
  const navigate = useNavigate()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

const handleLogin = async () => {
  try {
    const { data } = await API.post("/auth/login", {
      email,
      password
    });

    console.log("Login Response:", data);

    // 🔐 If MFA required
    if (data.mfaRequired) {
      navigate("/verify-otp", {
        state: { userId: data.userId }
      });
      return;   // VERY IMPORTANT
    }

    // ✅ Normal login
    localStorage.setItem("fullname", data.user.fullname);
    localStorage.setItem("token", data.token);

    navigate("/welcome");

  } catch (error) {
    console.log("Login Error:", error);
    alert(error.response?.data?.message || "Login Failed");
  }
};

  return (
    <div className='container'>
      <div className='card'>
        <h2>Login</h2>
        <div className='input-container'>
            <input type="email" placeholder='email' value={email} onChange={(e) => setEmail(e.target.value)}/>
            <input type="password" placeholder='password' value={password} onChange={(e) => setPassword(e.target.value)}/>
        </div>
        <div className='btn'>
          <button onClick={handleLogin}>login</button>
        </div>
        <div className='other-option'>
            <p>Don't have account! </p>
            <button onClick={() => navigate("/signup")}>Register</button>
        </div>
      </div>
    </div>
  )
}

export default Login