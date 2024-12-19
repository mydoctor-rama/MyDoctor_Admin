import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { config } from '../../../config';
import { AdminSidebarContext } from '../../../context/adminSidebarContext';
import { useContext } from 'react';

function SectionMenuLeft({isUserVendorActive}) {
    const { frontEndBaseUrl } = config;
    const { toggle, isSidebar } = useContext(AdminSidebarContext);
    const sidebarRef = useRef(null);
    const [storeId, setStoreId] = useState('')

    // let [isActiveCat, setIsActiveCat] = useState(false);
    // let [isActiveSubCat, setIsActiveSubCat] = useState(false);
    // let [isActiveStore, setIsActiveStore] = useState(false);
    // let [isActiveBanner, setIsActiveBanner] = useState(false);

    // const toggleSubMenu = (state, func) => {
    //     func(!state);
    // };

    // side bar close on outside clicking
    const handleClickOutside = (event) => {
        if (sidebarRef.current && !sidebarRef.current.contains(event.target) && window.innerWidth <= 768) {
            if (isSidebar) {
                toggle();
            };
        };
    };
    useEffect(() => {
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [isSidebar]);

    // Side bar close on side nav link clicking
    const handleSidebarClose = () => {
        if (window.innerWidth <= 768) {
            toggle();
        };
    };

    let vendor = JSON.parse(localStorage.getItem('vendor'))
    let vendor_id = vendor.uid
    const fetchVendorStore = async (vendor_id) => {
        try {
            const response = await fetch(`${config.backEndBaseUrl}api/user/vendor/store/${vendor_id}`, {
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
                let store_id = result.store_id
                setStoreId(store_id)
            }

        } catch (error) {
            console.error('Error fetching categories:', error);
            // Handle error state or display error message
        }
    }

    useEffect(() => {
        fetchVendorStore(vendor_id)
    }, [vendor_id])

    const handleLogout = () => {
        localStorage.removeItem('vendorUserId')
        localStorage.removeItem('vendorAuthToken')
        window.location.href = '/vendor';
    }

    return (
        <>

            {/* section-menu-left */}
            <div ref={sidebarRef} className="section-menu-left" style={{ left: isSidebar ? '0px' : '-100%' }}>
                <div className="box-logo" style={{ left: isSidebar ? '0px' : '-100%' }}>
                    <Link to="/admin" id="site-logo-inner">
                        <img className="" id="logo_header" alt="logo" src={`${frontEndBaseUrl}adminAssets/images/logo.png`} />
                    </Link>
                    <h6>Adilabad App</h6>
                    <div className="button-show-hide" onClick={toggle}>
                        <i className="icon-menu-left"></i>
                    </div>
                </div>
                <div className="center">
                    <div className="center-item">
                        <div className="center-heading">Main Home</div>
                        <ul className="menu-list">
                            <li className="menu-item">
                                <Link to="/vendor" className="menu-item-button">
                                    <div className="icon"><i className="icon-menu"></i></div>
                                    <div className="text" onClick={handleSidebarClose}>Dashboard</div>
                                </Link>
                            </li>
                        </ul>
                    </div>
                    <div className="center-item">
                        <div className="center-heading">All page</div>
                        <ul className="menu-list">
                            <li className="menu-item">
                                <Link to={isUserVendorActive == 'active' ? `/vendor/store/product/add/${storeId}` : ''} className="">
                                    <div className="icon"><i className="icon-layers"></i></div>
                                    <div className="text" onClick={handleSidebarClose}>Add Product</div>
                                </Link>
                            </li>
                            <li className="menu-item">
                                <Link to={isUserVendorActive == 'active' ? `/vendor/store/products/${storeId}` : ''} className="">
                                    <div className="icon"><i className="icon-list"></i></div>
                                    <div className="text" onClick={handleSidebarClose}>Product List</div>
                                </Link>
                            </li>
                            <li className="menu-item">
                                <Link to={isUserVendorActive == 'active' ? `/vendor/notifications` : ''} className="">
                                    <div className="icon"><i className="icon-alert-octagon"></i></div>
                                    <div className="text" onClick={handleSidebarClose}>Notifications</div>
                                </Link>
                            </li>
                            <li className="menu-item">
                                <Link to={isUserVendorActive == 'active' ? `setting` : ''} className="">
                                    <div className="icon"><i className="fa fa-cog"></i></div>
                                    <div className="text" onClick={handleSidebarClose}>Settings</div>
                                </Link>
                            </li>
                            <li className="menu-item">
                                <Link to={isUserVendorActive == 'active' ? `/vendor/customer-care`: ''} className="">
                                    <div className="icon"><i className="icon-phone"></i></div>
                                    <div className="text" onClick={handleSidebarClose}>Customer Care</div>
                                </Link>
                            </li>
                            <li className="menu-item">
                                <Link to="" onClick={() => handleLogout()}>
                                    <div className="icon"><i className="icon-log-out"></i></div>
                                    <div className="text" onClick={handleSidebarClose}>Log Out</div>
                                </Link>
                            </li>




                        </ul>
                    </div>
                </div>
            </div>
            {/* /section-menu-left */}

        </>
    )
}

export default SectionMenuLeft