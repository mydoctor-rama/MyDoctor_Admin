import React, { useEffect, useState } from 'react';
import "./navbar.css";
import { Link, NavLink } from 'react-router-dom';
import home from '../Assets/Images/home.png'
import notification from '../Assets/Images/notification.png'
import order from '../Assets/Images/order.png'
import profile from '../Assets/Images/profile.png'
import brand_logo from '../Assets/Images/brand_logo.png'
import profile_img from '../Assets/Images/profile_img.png'
import { ToastContainer, toast } from 'react-toastify';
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
								<NavLink to="/" className="nav__link">
									<img src={home} className="nav_logo" alt='nav_logo' />
									<span>Home</span>
								</NavLink>
							</li>
							<li className="nav__item">
								<NavLink to="/notifications" className="nav__link">
									<img src={notification} className="nav_logo" alt='nav_logo' />
									<div className='Notification'>
										<span>Notification</span>
									</div>
								</NavLink>
							</li>
							<li className="nav__item">
								<NavLink to="/stores/view/:id" className="nav__link">
									<span className='desktop_only'>Store</span>
								</NavLink>
							</li>

							<li className="nav__item">
								<NavLink to="/all-categories" className="nav__link">
									<span className='desktop_only'>Category</span>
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
								<NavLink to="/" className="nav__link">
									<img src={home} className="nav_logo home_logo" alt='nav_logo' />
									<span>Home</span>
								</NavLink>
							</li>
							<li className="nav__item">
								<NavLink to="/notifications" className="nav__link">
									<img src={notification} className="nav_logo notification_logo" alt='nav_logo' />
									<div className='Notification'>
										<span>Notification</span>
									</div>
								</NavLink>
							</li>
							<li className="nav__item">
								<NavLink to="/order/history" className="nav__link">
									<img src={order} className="nav_logo" alt='nav_logo' />
									<span className="mob_only">My Orders</span>
								</NavLink>
							</li>

							<li className="nav__item">
								<NavLink to="/profile" className="nav__link">
									<img src={profile} className="nav_logo" alt='nav_logo' />
									<span className="mob_only">My Profile</span>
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