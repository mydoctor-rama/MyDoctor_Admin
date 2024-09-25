import React, { useEffect, useState } from 'react';
import "./footer.css";
import { Link } from 'react-router-dom';
import brand_logo from '../Assets/Images/brand_logo.png';
import contact_call_png from '../Assets/Images/contact_call_png.png';
import whatsapp_pnp from '../Assets/Images/whatsapp_pnp.png';
import facebook_png from '../Assets/Images/facebook_png.png';
import insta_png from '../Assets/Images/insta_png.png';
import twitter_png from '../Assets/Images/twitter_png.png';
import { config } from '../../../config';

function Footer() {
	const [siteDetails, setSiteDetails] = useState(null);

	const fetchSiteDetails = async () => {
		try {
			const response = await fetch(`${config.backEndBaseUrl}api/user/site/details`, {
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
				setSiteDetails(result.data);
			} else {
				console.log('Internal server error');
			}

		} catch (error) {
			console.error('Error fetching data:', error);
		}
	}

	useEffect(() => {
		fetchSiteDetails();
	}, []);

	if (!siteDetails) {
		return <p>Loading...</p>;
	}

	const { socialDetails, seoDetails } = siteDetails;

	// Helper to get the social link value
	const getSocialLink = (type) => socialDetails.find(detail => detail.type === type)?.value;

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
								<p className='brand_name'>{seoDetails?.name}</p>
								<span className='brand_Location'>
									{seoDetails?.city}, {seoDetails?.state}, {seoDetails?.country}, {seoDetails?.continent}
								</span>
							</div>
							{/* <div className="social mobile_only_pos">

							</div> */}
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
								<li><Link to='/'> &gt; Privacy Policy</Link></li>
								<li><Link to='/'> &gt; Return and Refunds</Link></li>
								<li><Link to='/'> &gt; Purchase Guide</Link></li>
							</ul>
						</div>
						<div className="footer_social_links">
							<div className="social">
								<a href={`tel:${getSocialLink('call')}`}><img src={contact_call_png} className='call_icon' alt="call_icon" /></a>
								<a href={`https://wa.me/${getSocialLink('whatsapp')}`}><img src={whatsapp_pnp} alt="whatsapp_icon" /></a>
								<a href={getSocialLink('facebook')}><img src={facebook_png} alt="facebook_icon" /></a>
								<a href={getSocialLink('instagram')}><img src={insta_png} alt="insta_icon" /></a>
								<a href={getSocialLink('twitter')}><img src={twitter_png} alt="twitter_icon" /></a>
							</div>
							<div>
								<p>Copyright &copy; {seoDetails?.copywrite} {new Date().getFullYear()}  </p>
							</div>
						</div>
					</div>
				</div>
			</div>
		</>
	);
}

export default Footer;
