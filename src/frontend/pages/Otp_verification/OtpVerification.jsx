import React, { useEffect, useRef, useState } from 'react';
import "./otpVerification.css";

function OtpVerification() {
    const length = 4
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
        // only one last input allow in one field
        newOtp[index] = value.substring(value.length - 1);   
        setOtp(newOtp);
        
        const combineOtp = newOtp.join("");
        if (combineOtp.length === 4) {

            // API (combineOtp)

        };
        // Move to next input box if current field is filled
        if (value && index < length - 1 && inputRefs.current[index + 1]) {
            inputRefs.current[index + 1].focus();    
        };
        
    };

    const handleClick = (index) => {
        inputRefs.current[index].setSelectionRange(1, 1);
    };
    // Move to back input box on Backspace
    const handleKeyDown = (index, e) => {
        if (e.key === "Backspace" && !otp[index] && index > 0 && inputRefs.current[index - 1]) {
            inputRefs.current[index - 1].focus(); 
        };
    };

    return (
        <>
            <div className="otp_container">
                <div className="wrapper">

                    <div className="title">OTP sent to your email address</div>

                    <div className="otp_area">
                        {
                            otp.map((data, index) => {
                                return (
                                    <input
                                        type="text"
                                        key={index}
                                        ref={(input)=>(inputRefs.current[index] = input)}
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
            </div>

        </>
    )
}

export default OtpVerification