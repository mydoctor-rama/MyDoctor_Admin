import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { config } from '../../../config';
import { AdminSidebarContext } from '../../../context/adminSidebarContext';
import { useContext } from 'react';
import './navbar.css'
import share_icon from '../Assets/Images/share-icon.png';
import call_icon from '../Assets/Images/phone.png';

function Header() {
    const navigate = useNavigate();
    const [userData, setUserData] = useState(null)
    const { frontEndBaseUrl } = config;
    const { toggle, isSidebar } = useContext(AdminSidebarContext);
    const [logo, setLogo] = useState('')
    const [userImage, setUserImage] = useState('')
    const handleLogout = () => {
        localStorage.removeItem('vendorUserId')
        localStorage.removeItem('vendorAuthToken')
        window.location.href = '/vendor';
    }

    let uid = localStorage.getItem('vendorUserId')
    const fetchAdmin = async (uid) => {
        try {

            // Send the request
            const response = await fetch(`${config.backEndBaseUrl}api/user/${'8bf0589fef541a20'}`, {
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
                setUserData(result.data)
                setLogo(result.data.seoDetails.logo == '' ? config.backEndBaseUrl + config.placeHolderImage : config.backEndBaseUrl + result.data.seoDetails.logo || '')
                setUserImage(result.data.profile_image == '' ? config.backEndBaseUrl + config.placeHolderImage : config.backEndBaseUrl + result.data.profile_image || '')
            } else {
                console.log('internal server error')
            }

        } catch (error) {
            console.error('Error update data:', error);
        }
    }

    useEffect(() => {
        fetchAdmin(uid)
    }, [uid])


    return (
        <>
            {/* header-dashboard */}
            <div className="header-dashboard" style={{ width: isSidebar ? 'calc(100% - 280px)' : '100%' }}>
                <div className="wrap">
                    <div className="header-left">
                        <Link to="/vendor" style={{ display: isSidebar ? 'none' : 'block' }}>
                            <img className="" id="logo_header_mobile" alt="logo_header" src={`${logo}`} />
                        </Link>
                        <div className="button-show-hide" style={{ display: isSidebar ? 'none' : 'block' }} onClick={toggle}>
                            <i className="icon-menu-left"></i>
                        </div>

                    </div>
                    <div className="header-grid">

                        <div className='col_right'>

                            <button >
                                <img src={share_icon} className='icon' alt="share_icon" />
                            </button>

                            {/* Call icon functionality */}
                            <button >
                                <img src={call_icon} className='icon' alt="call_icon" />
                            </button>
                        </div>
                        {/* <div className="popup-wrap user type-header">
							<div className="dropdown">
								<button className="btn btn-secondary dropdown-toggle" type="button" id="dropdownMenuButton3" data-bs-toggle="dropdown" aria-expanded="false">
									<span className="header-user wg-user">
										<span className="image">
											<img src={`${userImage}`} class="userImage" alt="avatar_img" />
										</span>
										<span className="flex flex-column">
											<span className="body-title mb-2">Quantum Brize</span>
											<span className="text-tiny">Vendor</span>
										</span>
									</span>
								</button>
								<ul className="dropdown-menu dropdown-menu-end has-content" aria-labelledby="dropdownMenuButton3" >
									<li>
										<Link to="setting" className="user-item">
											<div className="icon">
												<i className="icon-user"></i>
											</div>
											<div className="body-title-2">Setting</div>
										</Link>
									</li>
									<li>
										<Link to="" className="user-item" onClick={() => handleLogout()}>
											<div className="icon">
												<i className="icon-log-out"></i>
											</div>
											<div className="body-title-2">Log out</div>
										</Link>
									</li>
								</ul>
							</div>
						</div> */}

                        {/* Share icon functionality */}

                    </div>
                </div>
            </div>


        </>
    )
}

export default Header