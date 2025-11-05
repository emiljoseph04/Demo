
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Login from './Pages/Login'
import Register from './Pages/Register'
import LandingPage from './Pages/LandingPage'

function App() {

  return (
    <>
      <Routes>
       <Route path="/" element={<Login/>}/>
        <Route path="/register" element={<Register/>}/>
          <Route path="/home" element={<LandingPage/>}/>

      </Routes>
    </>
  )
}

export default App
