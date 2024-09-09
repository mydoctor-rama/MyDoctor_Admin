import React, { useState } from "react";
import { Link, useParams } from 'react-router-dom';
import 'react-toastify/dist/ReactToastify.css';
import { ToastContainer, toast } from 'react-toastify';
import { FaEye, FaEyeSlash } from "react-icons/fa6";
import './SignInDetails.css';
import { config } from '../../../config';
import brand_logo from '../../components/Assets/Images/brand_logo.png';
import image from '../../components/Assets/Images/image.png';
import { useNavigate } from 'react-router-dom';

const SignInDetails = () => {
    const [userName, setUserName] = useState("");
    const [loading, setLoading] = useState(false); // State for loading
    const navigate = useNavigate();
    const {uid}= useParams()


    const onChange = (event) => {
        setUserName(event.target.value);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (userName=='') {
            toast.error("Please Add An User Name");
            return false;
        }
        setLoading(true); // Set loading to true when the request starts
        try {
            const response = await fetch(`${config.backEndBaseUrl}api/user/details/add/${uid}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    "userName": userName,
                })
            });
            const json = await response.json();
            if (json.status) {
                navigate('/')
            } else {
                console.log('Login failed:', json.message); // Debug log
                toast.error('Cannot Add User Name', {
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
                        <div className="login-logo">
                            <img src={brand_logo} alt="logo" />
                        </div>
                        <div className="login-center">
                            <h2>Add Your Name</h2>
                            <form onSubmit={handleSubmit}>
                                <input
                                    type="text"
                                    placeholder="user name"
                                    required
                                    name="user_name"
                                    value={userName}
                                    onChange={onChange}
                                />
                                {/* Password input can be added here if needed */}
                                <div className="login-center-buttons">
                                    <button type="submit" disabled={loading}>
                                        {loading ? "Sumbmiting..." : "Submit"}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default SignInDetails;