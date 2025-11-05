import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Register() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleRegister = () => {
        if (username && password) {
            localStorage.setItem(username, JSON.stringify({ username, password }));
            alert('Registration Successful!');
            navigate('/');
        } else {
            alert('Please enter username and password');
        }
    };

    return (
        <div>
            <div className='row'>
                <div className='col-4'></div>
                <div className='col-4 rounded border p-4'>
                    <h1 className='text-center'>Register</h1>
                    <input type='text' placeholder='Enter Username' value={username} onChange={(e) => setUsername(e.target.value)} className='form-control my-2'/>
                    <input type='password' placeholder='Enter Password' value={password} onChange={(e) => setPassword(e.target.value)} className='form-control my-2'/>
                    <div className='mt-3'>
                        <button className='btn btn-primary w-100' onClick={handleRegister}>Register</button>
                    </div>
                    <p className='mt-2'>
                        Already have an account? <Link to={"/"}>Login</Link>
                    </p>
                </div>
                <div className='col-4'></div>
            </div>
        </div>
    );
}

export default Register;
