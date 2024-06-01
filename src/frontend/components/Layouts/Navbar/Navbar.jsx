import React, { useEffect, useState } from 'react';
import "./navbar.css";
import { Link, NavLink } from 'react-router-dom';
import logo from "../../../assets/brand_logo.png";
import profile_img from "../../../assets/profile_img.png";
import share from "../../../assets/share_icon.png";
import call from "../../../assets/call_icon.png";
import { GiShoppingCart } from "react-icons/gi";
import { CgProfile } from "react-icons/cg";
import { IoHomeOutline } from "react-icons/io5";
import { IoMdNotificationsOutline } from "react-icons/io";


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
      <div className='navTop_container '>
        <div className="mobile_only">
          <div className="navTop_wrapper">
            <div className="col_left">
              <Link to="/"><img src={logo} className='brand_logo' alt="brand_logo" /></Link>
              <h1 className='brand_name'>Adilabad App</h1>
            </div>
            <div className="col_right">
              <Link to="/"><img src={share} className='icon' alt="share_icon" /></Link>
              <Link to="/"><img src={call} className='icon call_icon' alt="call_icon" /></Link>
            </div>
          </div>
        </div>
      </div>

      {/*DESKTOP & MOBILE HEADER SECTION START */}
      <header className={`${'header'} ${isScrolled === true ? 'onScroll' : ''}`} id="header">
        <nav className="nav">
          <div>
            <Link to="/" className="brand_logo header_brand_logo">
              <div className="brand">
                <img src={logo} className="brand_logo" alt="brand_logo" />
                <span>Adilabad App</span>
              </div>
            </Link>
          </div>

          <div className="nav__menu">
            <ul className="nav__list">
              <li className="nav__item">
                <NavLink to="/" className="nav__link">
                  <div className="nav_logo"><IoHomeOutline className='nav_icon' /></div>
                  <span>Home</span>
                </NavLink>
              </li>

              <li className="nav__item">
                <NavLink to="/" className="nav__link">
                  <span className='desktop_only'>Store</span>

                  <div className="nav_logo"><GiShoppingCart className='nav_icon' /></div>
                  <span className="mob_only">My Orders</span>
                </NavLink>
              </li>

              <li className="nav__item">
                <NavLink to="/" className="nav__link">
                  <span className='desktop_only'>Category</span>
                  
                  <div className="nav_logo"><CgProfile className='nav_icon' /></div>
                  <span className="mob_only">My Profile</span>
                </NavLink>
              </li>

              <li className="nav__item">
                <NavLink to="/" className="nav__link">
                  <div className="nav_logo"> <IoMdNotificationsOutline className='nav_icon' /></div>
                  <div className='Notification'>
                    <span>Notification</span>
                    <div className='notify_num'>25</div>
                  </div>
                </NavLink>
              </li>
            </ul>
          </div>

          <div className='contact_btn'>
            <button>Contact Us</button>
          </div>

          <div>
            <Link to="/">
              <img src={profile_img} className="profile_img" alt="brand_logo" />
            </Link>
          </div>
        </nav>
      </header>
      {/* HEADER SECTION END */}
    </>
  )
}

export default Navbar