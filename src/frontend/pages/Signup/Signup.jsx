import React, { useEffect, useState } from "react";
import { Link } from 'react-router-dom';
import { FaEye } from "react-icons/fa6";
import { FaEyeSlash } from "react-icons/fa6";
import './signup.css';
import { config } from '../../../config'



const Signup = () => {
	const { frontEndBaseUrl } = config;

    const [showPassword, setShowPassword] = useState(false);


    return (
        <>
            <div className="login-main">
                <div className="login-left">
                    <img src={`${frontEndBaseUrl}frontendAssets/image.png`} alt="img" />
                </div>
                <div className="login-right">
                    <div className="login-right-container">
                        <div className="login-logo">
                            <img src={`${frontEndBaseUrl}frontendAssets/brand_logo.png`} alt="logo" />
                        </div>
                        <div className="login-center">
                            <p>Please enter your details</p>
                            <form>
                                <input type="text" placeholder="User Name" />
                                <input type="email" placeholder="Email" />
                                <div className="pass-input-div">
                                    <input type={showPassword ? "text" : "password"} placeholder="Password" />
                                    {showPassword ? <FaEyeSlash onClick={() => { setShowPassword(!showPassword) }} /> : <FaEye onClick={() => { setShowPassword(!showPassword) }} />}
                                </div>

                                <div className="login-center-options">
                                    <div className="remember-div">
                                        <input type="checkbox" id="remember-checkbox" />
                                        <label htmlFor="remember-checkbox">
                                            Privacy & Terms
                                        </label>
                                    </div>
                                </div>
                                <div className="login-center-buttons">
                                    <button type="button">Sign Up</button>
                                </div>
                            </form>
                        </div>

                        <p className="login-bottom-p">
                            All ready have an account? <Link className="login-bottom-btn" to="/login">login</Link>
                        </p>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Signup;