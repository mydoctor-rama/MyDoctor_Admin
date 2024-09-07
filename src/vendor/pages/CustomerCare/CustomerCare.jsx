import React from 'react';
import './CustomerCare.css';
import customer_care from '../../components/Assets/Images/customer-care.png';
import MobileHeader from '../../components/MobileHeader/MobileHeader';

const CustomerCare = () => {
    return (
        <div className="customer-care">
            <MobileHeader title={"Customer Care"} link={"/vendor"} />

            <div className="header">
                <img
                    src={customer_care}
                    alt="Customer Support"
                    className="header-image"
                />
            </div>

            <div className="details">
                <div className="detail">
                    <h2>Location</h2>
                    <p>Ula, Howrah, Kolkata</p>
                </div>

                <div className="detail">
                    <h2>Email</h2>
                    <p>email@gmail.com</p>
                </div>

                <div className="detail">
                    <h2>Call</h2>
                    <p>+91 9123325003</p>
                </div>

                <div className="detail">
                    <h2>Map</h2>
                    <iframe
                        src="https://www.google.com/maps?q=Kolkata&output=embed"
                        className="map"
                        title="Location"
                    ></iframe>
                </div>
            </div>
        </div>
    );
};

export default CustomerCare;
