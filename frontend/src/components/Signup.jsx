import { useState } from 'react';
import './signup.css'
import { useNavigate } from 'react-router-dom'
import API from '../api/axios';

function Register() {

  const navigate = useNavigate();
  const [fullname, setFullname] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")

  const handleRegister = async() => {
    try {
      const res = await API.post("/auth/signup", {
        fullname,
        email,
        password,
        confirmPassword
      })
      console.log(res)

      navigate("/")
    } catch (error) {
      alert(error.response?.data?.message || "failed to register")
    }
  }
  return (
    <div className='container'>
      <div className='card'>
        <h2>SignUp</h2>
        <div className='input-container'>
          <input type="text" placeholder='fullname' value={fullname} onChange={(e) => setFullname(e.target.value)}/>
          <input type="email" placeholder='email' value={email} onChange={(e) => setEmail(e.target.value)}/>
          <input type="password" placeholder='Password' value={password} onChange={(e) => setPassword(e.target.value)}/>
          <input type="password" placeholder='confirm Password' value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)}/>
        </div>

        <div className='btn'>
          <button onClick={handleRegister}>Register</button>
        </div>

        <div className='other-option'>
          <p>Already have an account?</p>
          <button onClick={() => navigate("/")}>Login</button>
        </div>
      </div>
    </div>
  )
}

export default Register