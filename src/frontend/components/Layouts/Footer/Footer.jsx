import React from 'react';
import "./footer.css";
import logo from "../../../assets/brand_logo.png";
import { Link } from 'react-router-dom';
import call from "../../../assets/contact_call_png.png";
import facebook from "../../../assets/facebook_png.png";
import insta from "../../../assets/insta_png.png";
import twitter from "../../../assets/twitter_png.png";
import whatsapp from "../../../assets/whatsapp_pnp.png";


function Footer() {

  return (
    <>
      <div className='footer_container'>
        <div className="footer_wrapper">
          <div className="content_area">

            <div className="brand_info">
              <div className="brand_img">
                <img src={logo} alt="brand_logo" />
              </div>
              <div className="brand_details">
                <p className='brand_name'>Adilabad App</p>
                <span className='brand_Location'>Address : Adilabad Telangana</span>
                <br/>
                <span className='brand_Location'>India, Asia</span>
              </div>
              <div className="social mobile_only_pos">
                <Link to='/'><img src={call} className='call_icon' alt="call_icon" /></Link>
                <Link to='/'><img src={whatsapp} alt="whatsapp_icon" /></Link>
              </div>
            </div>

            <div className="footer_links">
              <ul>
                <li><Link to='/'> &gt; About Us</Link></li>
                <li><Link to='/'> &gt; Contact Us</Link></li>
                <li><Link to='/'> &gt; Blogs</Link></li>
                <li><Link to='/'> &gt; FAQs</Link></li>
                <li><Link to='/'> &gt; Chat Us</Link></li>
              </ul>
            </div>
            <div className="footer_links">
              <ul>
                <li><Link to='/'> &gt; Terms and Conditions</Link></li>
                <li><Link to='/'> &gt; Private Policy</Link></li>
                <li><Link to='/'> &gt; Return and Refunds</Link></li>
                <li><Link to='/'> &gt; Purchase Guide</Link></li>
              </ul>
            </div>
            <div className="footer_social_links">
              <div className="social">
                <Link to='/'><img src={facebook} alt="facebook_icon" /></Link>
                <Link to='/'><img src={insta} alt="insta_icon" /></Link>
                <Link to='/'><img src={twitter} alt="twitter_icon" /></Link>
                <Link to='/'><img src={whatsapp} className='desktop_only' alt="whatsapp_icon" /></Link>
                <Link to='/'><img src={call} className='desktop_only' alt="call_icon" /></Link>
              </div>
              <div><p>2024 @Copyright Adilabad</p></div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Footer