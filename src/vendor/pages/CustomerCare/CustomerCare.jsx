import React, { useState } from 'react'
import './CustomerCare.css';
import customer_care from '../../components/Assets/Images/customer-care.png';
import SectionMenuLeft from '../../components/SectionMenuLeft/SectionMenuLeft';
import { AdminSidebarContext } from '../../../context/adminSidebarContext';
import { useContext } from 'react';

const Notifications = () => {
    const [tab, setTab] = useState("all")
    const { isSidebar } = useContext(AdminSidebarContext);

    return (


        <>
            <div className="body">

                {/* #wrapper */}
                <div id="wrapper">
                    {/* #page */}
                    <div id="page" className="">
                        {/* layout-wrap */}
                        <div className="layout-wrap">
                            <SectionMenuLeft />

                            <div className="section-content-right">
                                {/* main-content */}
                                <div className="main-content" style={{ paddingLeft: isSidebar ? '280px' : '0px' }}>
                                    {/* main-content-wrap */}
                                    <div className="main-content-inner">
                                        <div className="flex items-center flex-wrap justify-between gap20 mb-27">
                                            <h3>Customer Care</h3>
                                        </div>
                                        <div className="customer-care">

                                            <div className="cus-header">
                                                <img
                                                    src={customer_care}
                                                    alt="Customer Support"
                                                    className="header-image"
                                                />
                                            </div>

                                            <div className="details-cus">
                                                <div className="detail-cus">
                                                    <p className='cus-title'>Location</p>
                                                    <p>Ula, Howrah, Kolkata</p>
                                                </div>

                                                <div className="detail-cus">
                                                    <p className='cus-title'>Email</p>
                                                    <p>email@gmail.com</p>
                                                </div>

                                                <div className="detail-cus">
                                                    <p className='cus-title'>Call</p>
                                                    <p>+91 9123325003</p>
                                                </div>

                                                <div className="detail-cus">
                                                    <p className='cus-title'>Map</p>
                                                    <iframe
                                                        src="https://www.google.com/maps?q=Kolkata&output=embed"
                                                        className="map"
                                                        title="Location"
                                                    ></iframe>
                                                </div>
                                            </div>
                                        </div>
                                        {/* /main-content-wrap */}
                                    </div>
                                    {/* /main-content-wrap */}

                                </div>
                                {/* /main-content */}
                            </div>
                            {/* /section-content-right */}
                        </div>
                        {/* /layout-wrap */}
                    </div>
                    {/* /#page */}
                </div>
                {/* /#wrapper */}


            </div>
        </>
    )
}
export default Notifications