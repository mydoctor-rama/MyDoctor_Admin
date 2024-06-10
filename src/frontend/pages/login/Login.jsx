import React, { useEffect, useState } from "react";
import { Link, useNavigate } from 'react-router-dom';
import 'react-toastify/dist/ReactToastify.css';
import { ToastContainer, toast } from 'react-toastify';
import { FaEye } from "react-icons/fa6";
import { FaEyeSlash } from "react-icons/fa6";
import './login.css'
import { config } from '../../../config'

const Login = () => {
	const { frontEndBaseUrl } = config;

	const navigate = useNavigate();
	const [showPassword, setShowPassword] = useState(false);
	const [userData, setUserData] = useState({
		"email": "",
		"password": ""
	})
	const onChange = (event) => {
		setUserData({ ...userData, [event.target.name]: event.target.value });
	};
	const handleSubmit = async (e) => {
		e.preventDefault()
		try {
			// const response = await fetch(`${url.dev.backEnd}api/user/log-in`, {
			// 	method: "POST",
			// 	headers: {
			// 		"Content-Type": "application/json",
			// 	},
			// 	body: JSON.stringify({
			// 		"email": userData.email,
			// 		"password": userData.password
			// 	})
			// })
			// const json = await response.json()
			// console.log(userData)



			let json = { success: false }
			if (userData.email == 'user@gmail.com' && userData.password == '123456') {
				json = { success: true, userId: '1', authToken: 'qwerty' }
			}
			if (json.success) {
				localStorage.setItem('userAuthToken', json.authToken);
				localStorage.setItem('userId', json.userId);
				console.log('Login successful:', config); // Debug log
				//navigate('/')
				window.location.href = '/';
			} else {
				console.log('Login failed:', json.message); // Debug log
				toast.error('Wrong Email or Password', {
					position: 'top-center',
				});
			}
		} catch (err) {
			console.log(err)
		}


	}


	return (
		<>
			<ToastContainer />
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
							<h2>Welcome back!</h2>
							<p>Please enter your details</p>
							<form onSubmit={handleSubmit}>
								<input type="text" placeholder="Email" required name="email" value={userData.email} onChange={onChange} />
								<div className="pass-input-div">
									<input type={showPassword ? "text" : "password"} placeholder="Password" required name="password" value={userData.password} onChange={onChange} />
									{showPassword ? <FaEyeSlash onClick={() => { setShowPassword(!showPassword) }} /> : <FaEye onClick={() => { setShowPassword(!showPassword) }} />}

								</div>

								<div className="login-center-options">
									<div className="remember-div">
										<input type="checkbox" id="remember-checkbox" />
										<label htmlFor="remember-checkbox">
											Remember Me
										</label>
									</div>
									<Link href="/" className="forgot-pass-link">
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