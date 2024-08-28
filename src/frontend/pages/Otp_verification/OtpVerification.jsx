import React, { useEffect, useRef, useState } from 'react';
import "./otpVerification.css";
import { Link } from 'react-router-dom';

function OtpVerification() {
    const length = 4;
    const [otp, setOtp] = useState(new Array(length).fill(""));
    const inputRefs = useRef([]);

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

    // Move to the previous input box on Backspace
    const handleKeyDown = (index, e) => {
        if (e.key === "Backspace" && !otp[index] && index > 0 && inputRefs.current[index - 1]) {
            inputRefs.current[index - 1].focus();
        };
    };

    const onComplete = (completeOtp) => {
        console.log("OTP entered:", completeOtp);
        // You can now trigger any action you need with the complete OTP
        // Example: Call your API with the complete OTP
        // apiCallToVerifyOtp(completeOtp);
    };

    return (
        <>
            <div className="otp_container">
                <h3>Please Verify Your Email</h3>
                <div className="wrapper">

                    <div className="title">OTP sent to your email address</div>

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
                <Link>
                    Change Email
                </Link>
            </div>
        </>
    )
}

export default OtpVerification;
