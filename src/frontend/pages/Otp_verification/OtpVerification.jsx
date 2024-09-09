import React, { useEffect, useRef, useState } from 'react';
import "./otpVerification.css";
import { Link, useParams, useNavigate, useSearchParams } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify'; // Import Toast for notifications
import { config } from "../../../config"; // Assuming you have a config file for your API base URL

function OtpVerification() {
    const length = 4;
    const [otp, setOtp] = useState(new Array(length).fill(""));
    const inputRefs = useRef([]);
    const { uid } = useParams();
    const navigate = useNavigate(); // Initialize useNavigate
    const [searchParams] = useSearchParams();
    const userType = searchParams.get('s');
    useEffect(() => {
        if (inputRefs.current[0]) {
            inputRefs.current[0].focus();
        }
    }, []);

    const handleChange = (index, e) => {
        const value = e.target.value;
        if (isNaN(value)) return;

        const newOtp = [...otp];
        // only allow the last input in each field
        newOtp[index] = value.substring(value.length - 1);
        setOtp(newOtp);

        const combinedOtp = newOtp.join("");
        if (combinedOtp.length === length && combinedOtp.split("").every((char) => char !== "")) {
            onComplete(combinedOtp);
        }

        // Move to the next input box if the current field is filled
        if (value && index < length - 1 && inputRefs.current[index + 1]) {
            inputRefs.current[index + 1].focus();
        };
    };

    const handleClick = (index) => {
        inputRefs.current[index].setSelectionRange(1, 1);
    };

    const handleKeyDown = (index, e) => {
        if (e.key === "Backspace" && !otp[index] && index > 0 && inputRefs.current[index - 1]) {
            inputRefs.current[index - 1].focus();
        };
    };

    const onComplete = async (completeOtp) => {
        console.log("OTP entered:", completeOtp);
        try {
            const response = await fetch(`${config.backEndBaseUrl}api/user/otp/verify`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ otp: completeOtp, user_id: uid }), // Send the OTP in the request body
            });

            if (!response.ok) {
                throw new Error('Network response was not ok');
            }

            const result = await response.json();
            if (result.status) {
                toast.success("OTP verified successfully!", {
                    position: 'top-center',
                });
                let user = result.user;
                let token = result.token;
                localStorage.setItem('userAuthToken', token);
                localStorage.setItem('user', JSON.stringify(user));
                setTimeout(() => {
                    if (userType == 'o') {
                        navigate(`/`) 
                    } else {
                        navigate(`/sign-in/details/${result.user.uid}`) 
                    }

                    // Redirect to the login page after a delay
                    // navigate('/login'); 
                }, 1500);
            } else {
                toast.error("OTP verification failed: " + result.message || "Unknown error", {
                    position: 'top-center',
                });
            }

        } catch (error) {
            console.error("Error verifying OTP:", error);
            toast.error("Error verifying OTP: " + error.message);
        }
    };

    return (
        <>
            <ToastContainer />
            <div className="otp_container">
                <h3>Please Verify Your Phone Number</h3>
                <div className="wrapper">
                    <div className="title">OTP sent to your Phone</div>
                    <div className="otp_area">
                        {
                            otp.map((data, index) => {
                                return (
                                    <input
                                        type="text"
                                        key={index}
                                        ref={(input) => (inputRefs.current[index] = input)}
                                        value={data}
                                        onChange={(e) => handleChange(index, e)}
                                        onClick={() => handleClick(index)}
                                        onKeyDown={(e) => handleKeyDown(index, e)}
                                    />
                                )
                            })
                        }
                    </div>
                </div>
                <Link to="/sign-in"> {/* Provide a link to change email */}
                    Change Number
                </Link>
                <Link to="/resend-otp"> {/* Provide a link to resend OTP */}
                    Resend OTP
                </Link>
            </div>
        </>
    );
}

export default OtpVerification;