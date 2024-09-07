import React from 'react';
import "./footer.css";
import { Link } from 'react-router-dom';
import brand_logo from '../Assets/Images/brand_logo.png';
import contact_call_png from '../Assets/Images/contact_call_png.png';
import whatsapp_pnp from '../Assets/Images/whatsapp_pnp.png';
import facebook_png from '../Assets/Images/facebook_png.png';
import insta_png from '../Assets/Images/insta_png.png';
import twitter_png from '../Assets/Images/twitter_png.png';



function Footer() {

	return (
		<>
			<div className='footer_container'>
				<div className="footer_wrapper">
					<div className="content_area">

						<div className="brand_info">
							<div className="brand_img">
								<img src={brand_logo} alt="logo" />
							</div>
							<div className="brand_details">
								<p className='brand_name'>Adilabad App</p>
								<span className='brand_Location'>Address : Adilabad Telangana</span>
								<br />
								<span className='brand_Location'>India, Asia</span>
							</div>
							<div className="social mobile_only_pos">
								<Link to='/'><img src={contact_call_png} className='call_icon' alt="call_icon" /></Link>
								<Link to='/'><img src={whatsapp_pnp} alt="whatsapp_icon" /></Link>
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
								<Link to='/'><img src={facebook_png} alt="facebook_icon" /></Link>
								<Link to='/'><img src={insta_png} alt="insta_icon" /></Link>
								<Link to='/'><img src={twitter_png} alt="twitter_icon" /></Link>
								<Link to='/'><img src={whatsapp_pnp} className='desktop_only_position' alt="whatsapp_icon" /></Link>
								<Link to='/'><img src={contact_call_png} className='desktop_only_position' alt="call_icon" /></Link>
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