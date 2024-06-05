import React from 'react';
import "./footer.css";
import { Link } from 'react-router-dom';
import { config } from '../../../config'



function Footer() {
	const { frontEndBaseUrl } = config;

  return (
    <>
      <div className='footer_container'>
        <div className="footer_wrapper">
          <div className="content_area">

            <div className="brand_info">
              <div className="brand_img">
                <img src={`${frontEndBaseUrl}frontendAssets/brand_logo.png`} alt="logo" />
              </div>
              <div className="brand_details">
                <p className='brand_name'>Adilabad App</p>
                <span className='brand_Location'>Address : Adilabad Telangana</span>
                <br/>
                <span className='brand_Location'>India, Asia</span>
              </div>
              <div className="social mobile_only_pos">
                <Link to='/'><img src={`${frontEndBaseUrl}frontendAssets/contact_call_png.png`} className='call_icon' alt="call_icon" /></Link>
                <Link to='/'><img src={`${frontEndBaseUrl}frontendAssets/whatsapp_pnp.png`} alt="whatsapp_icon" /></Link>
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
                <Link to='/'><img src={`${frontEndBaseUrl}frontendAssets/facebook_png.png`} alt="facebook_icon" /></Link>
                <Link to='/'><img src={`${frontEndBaseUrl}frontendAssets/insta_png.png`} alt="insta_icon" /></Link>
                <Link to='/'><img src={`${frontEndBaseUrl}frontendAssets/twitter_png.png`} alt="twitter_icon" /></Link>
                <Link to='/'><img src={`${frontEndBaseUrl}frontendAssets/whatsapp_pnp.png`} className='desktop_only' alt="whatsapp_icon" /></Link>
                <Link to='/'><img src={`${frontEndBaseUrl}frontendAssets/contact_call_png.png`} className='desktop_only' alt="call_icon" /></Link>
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