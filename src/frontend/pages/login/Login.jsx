import React, { useState } from "react";
import { Link } from 'react-router-dom';
import 'react-toastify/dist/ReactToastify.css';
import { ToastContainer, toast } from 'react-toastify';
import { FaEye } from "react-icons/fa6";
import { FaEyeSlash } from "react-icons/fa6";
import './login.css';
import { config } from '../../../config';
import brand_logo from '../../components/Assets/Images/brand_logo.png';
import image from '../../components/Assets/Images/image.png';

const Login = () => {
    const [showPassword, setShowPassword] = useState(false);
    const [userData, setUserData] = useState({
        "phoneNumber": "", // Changed to phoneNumber
        "password": ""
    });

    const onChange = (event) => {
        setUserData({ ...userData, [event.target.name]: event.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await fetch(`${config.backEndBaseUrl}api/user/log-in`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    "phoneNumber": userData.phoneNumber, // Changed to phoneNumber
                    "password": userData.password,
                    "type": 'user'
                })
            });
            const json = await response.json();
            // console.log(json)
            if (json.status) {
                let user = json.data.user;
                let token = json.data.token;

                localStorage.setItem('userAuthToken', token);
                localStorage.setItem('user', JSON.stringify(user));
                window.location.href = '/';
                // console.log(JSON.parse(localStorage.getItem('user')))

            } else {
                console.log('Login failed:', json.message); // Debug log
                toast.error('Wrong Phone Number or Password', {
                    position: 'top-center',
                });
            }

        } catch (err) {
            console.log(err);
        }
    }

    return (
        <>
            <ToastContainer />
            <div className="login-main">
                <div className="login-left">
                    <img src={image} alt="img" />
                </div>
                <div className="login-right">
                    <div className="login-right-container">
                        <div className="login-logo">
                            <img src={brand_logo} alt="logo" />
                        </div>
                        <div className="login-center">
                            <h2>Welcome back!</h2>
                            {/* <p>Please enter your details</p> */}
                            <form onSubmit={handleSubmit}>
                                <input 
                                    type="text" 
                                    placeholder="Phone Number" // Updated placeholder
                                    required 
                                    name="phoneNumber" // Updated name
                                    value={userData.phoneNumber} // Updated value
                                    onChange={onChange} 
                                />
                                <div className="pass-input-div">
                                    <input 
                                        type={showPassword ? "text" : "password"} 
                                        placeholder="Password" 
                                        required 
                                        name="password" 
                                        value={userData.password} 
                                        onChange={onChange} 
                                    />
                                    {showPassword ? <FaEyeSlash onClick={() => { setShowPassword(!showPassword) }} /> : <FaEye onClick={() => { setShowPassword(!showPassword) }} />}
                                </div>

                                <div className="login-center-options">
                                    <div className="remember-div">
                                        <input type="checkbox" id="remember-checkbox" />
                                        <label htmlFor="remember-checkbox" className="label">
                                            Remember Me
                                        </label>
                                    </div>
                                    <Link to="/" className="forgot-pass-link label">
                                        Forgot password?
                                    </Link>
                                </div>
                                <div className="login-center-buttons">
                                    <button type="submit">Log In</button>
                                </div>
                            </form>
                        </div>

                        <p className="login-bottom-p">
                            Don't have an account? <Link className="login-bottom-btn" to="/signup">Signup</Link>
                        </p>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Login;