import React, { useState, useEffect } from 'react';
import "./signup.css";
import { Link, useNavigate } from "react-router-dom";
import { LiaEyeSolid, LiaEyeSlashSolid } from "react-icons/lia";

function Signup() {

    const [username, setUsername] = useState();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [passwordShowIcon, setPasswordShowIcon] = useState(false);
    const [errors, setErrors] = useState([]);
    const [wrongCredentials, setWrongCredentials] = useState(false);

    const navigate = useNavigate();

    useEffect(() => {
        const auth = localStorage.getItem(" ");
        if (auth) {
            navigate("/");
        };
    });

    const validate = () => {     // Form Validation
        const error = {};

        if (!username) {
            error.username = "Enter your name!"
        } else if (username.length <= 1) {
            error.username = "Name must be more than 1 letter!"
        } else {
            error.username = "";
        };

        if (!email) {
            error.email = "Enter your email!"
        } else if (!/\S+@\S+\.\S+/.test(email)) {
            error.email = "Email is not valid format!"
        } else {
            error.email = "";
        }

        if (!password) {
            error.password = "Enter password!";
        } else if (password.length <= 5) {
            error.password = "Password must be more than 5 characters!";
        } else {
            error.password = "";
        };

        return error;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const errorMsgs = validate(); // Form Validation handle
        setErrors(errorMsgs);
        
        if (!errorMsgs.username && !errorMsgs.email && !errorMsgs.password && !wrongCredentials) {
            navigate("/user/verification");
        };


        // API call 
        // setWrongCredentials(true)   // in error
    };
    return (
        <div className="signup_container">
            <div className="wrapper">

                <div className="col">
                    <div className="title">Sign up</div>

                    <form onSubmit={handleSubmit} action="" className="signup_form">
                        <input type='text' placeholder='Enter Full Name*' value={username} onChange={(e) => setUsername(e.target.value)} />
                        {errors && <div className="error_msg">{errors.username}</div>}
                        <input type='text' placeholder='Enter your email*' value={email} onChange={(e) => setEmail(e.target.value)} />
                        {errors && <div className="error_msg">{errors.email}</div>}

                        <span className="password_wrapper">
                            <input type={(!passwordShowIcon && "password") || (passwordShowIcon && "text")} placeholder='Enter password*' value={password} onChange={(e) => setPassword(e.target.value)} />
                            <span onClick={() => setPasswordShowIcon((pre) => (!pre))}>
                                {!passwordShowIcon && <LiaEyeSolid className="toggle_Icon" />}
                                {passwordShowIcon && <LiaEyeSlashSolid className="toggle_Icon" />}
                            </span>
                        </span>
                        {errors && <div className="error_msg">{errors.password}</div>}

                        <p>Already have an account? <span><Link to="/login">Login</Link></span></p>
                        <button type='Submit' className="signup_btn">Submit</button>
                    </form>

                    {/* If user filled wrong information */}

                    {/* <div className="wrong_credentials">
                        {wrongCredentials && <span>Already have an user with this email id!!</span>}
                    </div> */}
                </div>

                <div className="col">
                    <div className="signup_design">
                        <div className="signup_design_inner"></div>
                        <div className="signup_design_inner2"></div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Signup