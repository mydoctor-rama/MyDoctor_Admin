import React, { useEffect, useState } from "react";
import { Link } from 'react-router-dom';
import './VendorOnboard.css'
import { config } from "../../../config";
import { AiOutlineRight } from "react-icons/ai";


const VendorOnboard = () => {
    const [logo, setLogo] = useState('../../components/Assets/Images/brand_logo.png')
    const [title, setTitle] = useState('')

    const fetchAdmin = async () => {
        try {

            // Send the request
            const response = await fetch(`${config.backEndBaseUrl}api/user/${'8bf0589fef541a20'}?q=v`, {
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
                setLogo(result.data.seoVendorDetails.logo == '' ? config.backEndBaseUrl + config.placeHolderImage : config.backEndBaseUrl + result.data.seoVendorDetails.logo || '')
                setTitle(result.data.seoVendorDetails.name)

            } else {
                console.log('internal server error')
            }

        } catch (error) {
            console.error('Error update data:', error);
        }
    }

    useEffect(() => {
        fetchAdmin()
    }, [])


    return (

        <>
            <div className="login-main">
                <div className="login-right">
                    <div className="login-right-container">
                        <div className="login-logo">
                            <img src={logo} alt="logo" />
                        </div>
                        <div className="login-center">
                            <h4 >Welcone To {title} Login</h4>
                            <div className="div-con">
                                <h5>Add Your business Store</h5>
                                <p>If You are a new user, then first add your store details</p>
                                <Link type="button" className="btns" to={`/vendor/sing-up`}>
                                    {"Add Business"} <AiOutlineRight/>
                                </Link>
                            </div>
                            <div className="div-con" style={{ marginTop: '50px' }}>
                                <h5>Allready Have an Account</h5>
                                <p>If your store details is Added. then please login with your registered Phone Number</p>
                                <Link type="button" className="btns" to={`/vendor/login`}>
                                    {"Login"} <AiOutlineRight/>
                                </Link>
                            </div>
                        </div>

                    </div>
                </div>
            </div >

        </>
    );
};

export default VendorOnboard;