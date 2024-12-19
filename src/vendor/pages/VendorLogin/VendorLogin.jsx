import React, { useState } from "react";
import { Link } from 'react-router-dom';
import 'react-toastify/dist/ReactToastify.css';
import { ToastContainer, toast } from 'react-toastify';
import { FaEye } from "react-icons/fa6";
import { FaEyeSlash } from "react-icons/fa6";
import './AdminLogin.css'
import { config } from '../../../config'
import image from '../../components/Assets/Images/image.png';
import { useNavigate } from 'react-router-dom';


const VendorLogin = () => {
	const [loading, setLoading] = useState(false);
	const [userData, setUserData] = useState({
		"phoneNumber": "",
	});
	const navigate = useNavigate();
	const onChange = (event) => {
		setUserData({ ...userData, [event.target.name]: event.target.value });
	};

	const handleSubmit = async (e) => {
		e.preventDefault();
		if (!/^\d{10}$/.test(userData.phoneNumber)) {
			toast.error("Phone number must be 10 digits");
			return false;
		}
		setLoading(true);
		try {
			const response = await fetch(`${config.backEndBaseUrl}api/user/sign-in`, {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify({
					"phoneNumber": userData.phoneNumber,
					"type": 'vendor'
				})
			});
			const json = await response.json();
			if (json.status) {
				if (json.data.type == "newUser") {
					toast.error('Wrong Phone Number', {
						position: 'top-center',
					});
				} else {
					localStorage.setItem('tempNumber', userData.phoneNumber)
					navigate(`/vendor/verify-otp/${json.data.user.uid}`)
				}
			} else {
				console.log('Login failed:', json.message); // Debug log
				toast.error('Wrong Phone Number', {
					position: 'top-center',
				});
			}
		} catch (err) {
			console.log(err);
			toast.error('An error occurred. Please try again.', {
				position: 'top-center',
			});
		} finally {
			setLoading(false); // Set loading to false when the request completes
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
						{/* <div className="login-logo">
                            <img src={brand_logo} alt="logo" />
                        </div> */}
						<div className="login-center">
							<h2>Login</h2>
							<p>Please Enter Your Phone Number</p>
							<form onSubmit={handleSubmit}>
								<input
									type="text"
									placeholder="Phone Number"
									required
									name="phoneNumber"
									value={userData.phoneNumber}
									onChange={onChange}
								/>
								{/* Password input can be added here if needed */}
								<div className="login-center-buttons">
									<button type="submit" disabled={loading}>
										{loading ? "Signing In..." : "Sign In"}
									</button>
								</div>
								<Link type="button" className="btn btn-lg signUpBtn" to={`/vendor/sing-up`}>
									Sign Up
								</Link>
							</form>
						</div>
					</div>
				</div>
			</div>
		</>
	);
};

export default VendorLogin;