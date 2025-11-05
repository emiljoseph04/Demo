import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

function Login() {
     const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleLogin = () => {
    const storedUser = JSON.parse(localStorage.getItem('user'));

    if (!storedUser) {
      alert('No user found. Please register first.');
      return;
    }

    if (username === storedUser.username && password === storedUser.password) {
      localStorage.setItem('isLoggedIn', 'true');
      navigate('/home');
    } else {
      alert('Invalid username or password');
    }
  };
    return (
        <>
            <div className='row'>
                <div className='col-4'></div>
                <div className='col-4 rounded border'>
                    <h1 className='text-center'>Login</h1>
                    <input type='text' placeholder='Enter Username' value={username} onChange={(e) => setUsername(e.target.value)}/>
                    <input type='text' placeholder='Enter password' value={password} onChange={(e) => setPassword(e.target.value)}/>
                    <div className='mt-3'>
                        <button className='btn btn-primary text-center' onClick={handleLogin}>Login</button>
                    </div>
                    <p>Don't have an account?<Link to={"/register"}>Register</Link></p>

                </div>

                <div className='col-4'></div>

            </div>
        </>
    )
}

export default Login
