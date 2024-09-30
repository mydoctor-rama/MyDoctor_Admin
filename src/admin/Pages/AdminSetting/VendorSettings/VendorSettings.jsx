import React, { useState, useRef, useEffect } from 'react';
import '../AdminAccount/accountForm.css';
import { config } from '../../../../config';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './VendorSettings.css'

function VendorSettings() {
    const [isActive, setIsActive] = useState(0);
    

    const handleIsActiveCheckboxChange = () => {
        setIsActive(isActive == 1 ? 0 : 1);
    };

    const fetchVendorSettings = async () =>{
        try {
            const response = await fetch(`${config.backEndBaseUrl}api/user/vendor/social/count/status`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                },
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const result = await response.json();
            if (result.status) {
                setIsActive(result.detailsIsShow)
            } else {
                setIsActive(0)
            }

        } catch (error) {
            console.error('Error update data:', error);
        }
    }

    useEffect(()=>{
        fetchVendorSettings()
    },[])


    const handleForm = async (event) => {
        event.preventDefault();
        try {
            let jsonData = {
                SocialCountStatus : isActive
            };

            const response = await fetch(`${config.backEndBaseUrl}api/user/vendor/social/count/status`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(jsonData),
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const result = await response.json();
            if (!result.status) {
                toast.error(result.errors[0].msg, {
                    position: 'top-center',
                });
            } else {
                toast.success(result.message, {
                    position: 'top-center',
                });
                // resetForm();
            }

        } catch (error) {
            console.error('Error update data:', error);
        }
    };

    return (
        <>
            <ToastContainer />
            <div className="wg-box wg-box-container">
                <form className="form-new-product form-style-1" onSubmit={handleForm}>
                <fieldset>
                        <div className="body-title">Social Media Count show/hide:</div>
                        <label className="switch">
                            <input type="checkbox" checked={isActive} onChange={handleIsActiveCheckboxChange} />
                            <span className="slider round"></span>
                        </label>
                    </fieldset>

                    <div className="bot from_btn_wrap">
                        <button type="submit" className="tf-button w208 h10 from_btn">Submit</button>
                    </div>
                </form>
            </div>
        </>
    );
}

export default VendorSettings;
