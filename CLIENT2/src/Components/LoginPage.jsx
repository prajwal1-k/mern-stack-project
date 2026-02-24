import React, { useState } from 'react';
import {Link, useNavigate} from 'react-router-dom'
import "../styles/login.css"
import axios from 'axios'


const LoginForm = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    let navigate = useNavigate()

    const handleSubmit = (e) => {
        e.preventDefault();

        console.log('Form submitted: ', email, password);
        axios.post('http://localhost:9900/user/logincredentials', {email, password})
        .then((res)=>{
            console.log(res)
            if (res.status === 200) {
                alert(res.data && res.data.message ? res.data.message : 'Login successful')
                localStorage.setItem('user-email', email)
                navigate("/menu")
            } else {
                alert(res.data && res.data.message ? res.data.message : 'Login failed')
            }
        })
        .catch((error) => {
            console.error('Login error', error)
            if (error.response && error.response.status === 401) {
                alert('Invalid credentials')
            } else if (error.response && error.response.data && error.response.data.message) {
                alert('Login error: ' + error.response.data.message)
            } else {
                alert('Login error: ' + (error.message || 'Unknown error'))
            }
        })
    };

    const togglePasswordVisibility = () => {
        setShowPassword(!showPassword);
      };

    return (
        <div id="LoginForm">
            <div className="floating-food">🍔</div>
            <div className="floating-food">🍣</div>
            <div className="floating-food">🍕</div>

            <div className="auth-container">
                <div className="logo">BCAQuickBite</div>
                
                <form className="auth-form" onSubmit={handleSubmit}>
                    <h2>Login</h2>
                    <div className="input-group">
                        <input 
                            type="email" 
                            value={email} 
                            onChange={(e) => setEmail(e.target.value)} 
                            placeholder=" " 
                        />
                        <label>Email Address</label>
                    </div>

                    <div className="input-group">
                       
                        <input type={showPassword ? "text" : "password"} id="password" placeholder=" " value={password} onChange={(e) => setPassword(e.target.value)}   required />
                        <label>Password</label>
                        <i className={`fas ${showPassword ? "fa-eye-slash" : "fa-eye"} password-toggle`} onClick={togglePasswordVisibility}></i>
                       
                    </div>

                    <button type="submit" className="submit-btn">Sign In</button>
                    <div className="auth-switch">
                        New user? <Link to='/register'>Create account</Link>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default LoginForm;
