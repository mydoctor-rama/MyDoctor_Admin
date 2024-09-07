import React, { useEffect, useState } from 'react';
import "./navbar.css";
import { Link, NavLink } from 'react-router-dom';
import home from '../Assets/icons/Home.svg'
import notification from '../Assets/icons/Notification.svg'
import order from '../Assets/icons/MyOrders.svg'
import brand_logo from '../Assets/Images/brand_logo.png'
import profile_img from '../Assets/Images/profile_img.png'
import customer_care from '../Assets/icons/MyProfile.svg'
import 'react-toastify/dist/ReactToastify.css';


function Navbar() {
	const [isScrolled, setIsScrolled] = useState(false);

	useEffect(() => {
		window.onscroll = () => {
			setIsScrolled(window.scrollY === 0 ? false : true)
		}
		return () => {
			window.onscroll = null;
		}

	}, []);



	return (
		<>
			<header className={`${'desktop_mobile_navbar'} ${isScrolled === true ? 'onScroll' : ''}`} id="desktop_mobile_navbar">
				{/*DESKTOP NAVBAR*/}
				<nav className="desktop_navbar">
					<div>
						<Link to="/" className="brand_logo header_brand_logo">
							<div className="brand">
								<img src={brand_logo} className="brand_logo" alt="brand_logo" />
								<span>Adilabad App</span>
							</div>
						</Link>
					</div>

					<div className="nav__menu">
						<ul className="nav__list">
							<li className="nav__item">
								<NavLink to="/vendor" className="nav__link">
									<img src={home} className="nav_logo" alt='nav_logo' />
									<span>Home</span>
								</NavLink>
							</li>
							<li className="nav__item">
								<NavLink to="/vendor/notifications" className="nav__link">
									<img src={notification} className="nav_logo" alt='nav_logo' />
									<div className='Notification'>
										<span>Notification</span>
									</div>
								</NavLink>
							</li>
							<li className="nav__item">
								<NavLink to="/vendor/customer-care" className="nav__link">
									<span className='desktop_only'>Customer Care</span>
								</NavLink>
							</li>
						</ul>
					</div>

					<div className='contact_btn'>
						<button>Contact Us</button>
					</div>

					<div>
						<Link to="/profile">
							<img src={profile_img} className="profile_img" alt="profile_img" />
						</Link>
					</div>
				</nav>

				{/*MOBILE NAVBAR*/}
				<nav className="mobile_navbar">
					<div className="nav__menu">
						<ul className="nav__list">
							<li className="nav__item">
								<NavLink to="/vendor" className="nav__link">
									<img src={home} className="nav_logo" alt='nav_logo' />
									<span>Home</span>
								</NavLink>
							</li>
							<li className="nav__item">
								<NavLink to="/vendor/notifications" className="nav__link">
									<img src={notification} className="nav_logo notification_logo" alt='nav_logo' />
									<span>Notification</span>
								</NavLink>
							</li>
							<li className="nav__item">
								<NavLink to="/vendor/customer-care" className="nav__link">
									<img src={customer_care} className="nav_logo" alt='nav_logo' />
									<span className="mob_only">Customer Care</span>
								</NavLink>
							</li>

						</ul>
					</div>
				</nav>
			</header>
		</>
	)
}

export default Navbar