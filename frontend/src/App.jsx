import './index.css'
import { BrowserRouter, Routes, Route} from 'react-router-dom'
import Login from './components/Login'
import WelcomePage from './components/WelcomePage'
import Signup from './components/Signup'
import VerifyOtp from './components/VerifyOtp'

function App() {
  return(
    <BrowserRouter>
      <Routes>
        <Route path='/' element={ <Login /> }/>
        <Route path='/welcome' element={ <WelcomePage /> }/>
        <Route path='/signup' element={ <Signup /> }/>
        <Route path="/verify-otp" element={<VerifyOtp />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App

