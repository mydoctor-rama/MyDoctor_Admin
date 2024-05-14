import React, { useState, useEffect } from 'react';
import  "./login.css";
import { Link, useNavigate } from "react-router-dom";
import { LiaEyeSolid, LiaEyeSlashSolid } from "react-icons/lia";


function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordShowIcon, setPasswordShowIcon] = useState(false);
  const [errors, setErrors] = useState([]);
  // const [wrongCredentials, setWrongCredentials] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    const auth = localStorage.getItem(" ");
    if (auth) {
      navigate("/");
    };
  });

  
  const validate = () => {     // Form Validation
    const error = {};

    if (!email) {
      error.email = "Enter your registered email!";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      error.email = "Email is not valid format!";
    } else {
      error.email = "";
    };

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

  };


  return (
    <>
      <div className="login_container">
        <div className="wrapper">

          <div className="col">
            <div className="login_design">
              <div className="login_design_inner"></div>
              <div className="login_design_inner2"></div>
            </div>
          </div>

          <div className="col">
            <div className="title">Login</div>

            <form onSubmit={handleSubmit} action="" className="login_form">
              <input type='text' placeholder='Enter your email*' value={email} onChange={(e) => setEmail(e.target.value)} />
              {errors && <div className="error_msg">{errors.email}</div>}
              
              <span className="password_wrapper">
                <input type={(!passwordShowIcon && "password") || (passwordShowIcon && "text")} placeholder='Enter password*' value={password} onChange={(e) => setPassword(e.target.value)} />
                <span onClick={()=>setPasswordShowIcon((pre)=>(!pre))}>
                  {!passwordShowIcon && <LiaEyeSolid className="toggle_Icon"  />}
                  {passwordShowIcon && <LiaEyeSlashSolid className="toggle_Icon"/>}
                </span>
              </span>
              {errors && <div className="error_msg">{errors.password}</div> }

              <p>Don't have an account? <span><Link to="/signup">Sign Up</Link></span></p>
              <button type='Submit' className="login_btn">Submit</button>
            </form>

            {/* If user filled wrong information */}

            {/* <div className="wrong_credentials">
              {wrongCredentials && <span>Wrong Credentials!!</span>}
            </div> */}
          </div>
        </div>
      </div>
    </>
  )
}

export default Login