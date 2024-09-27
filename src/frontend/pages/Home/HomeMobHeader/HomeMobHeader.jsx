import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import './HomeMobHeader.css';
// import brand_logo from '../../../components/Assets/Images/brand_logo.png';
import share_icon from '../../../components/Assets/Images/share_icon.png';
import call_icon from '../../../components/Assets/Images/call_icon.png';
import { config } from '../../../../config';
// import Spinner from 'react-bootstrap/Spinner'; // import Spinner for loading

function HomeMobHeader() {

    const handleShare = () => {
        if (navigator.share) {
            navigator.share({
                title: 'Check out this page',
                text: 'I found this interesting!',
                url: window.location.href
            }).then(() => {
                console.log('Thanks for sharing!');
            }).catch((error) => {
                console.error('Error sharing:', error);
            });
        } else {
            // Fallback for browsers that don't support the Web Share API
            copyToClipboard(window.location.href);
            // alert('Link copied to clipboard!');
        }
    };

    const copyToClipboard = (text) => {
        const tempInput = document.createElement('input');
        tempInput.value = text;
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand('copy');
        document.body.removeChild(tempInput);
    };

    const [logo, setLogo] = useState('');
    const [title, setTitle] = useState('');
    const [loading, setLoading] = useState(true); // loading state

    const fetchSiteDetails = async () => {
        try {
            // Send the request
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
                const logoUrl = result.data.seoDetails.logo
                    ? config.backEndBaseUrl + result.data.seoDetails.logo
                    : config.backEndBaseUrl + config.placeHolderImage;
                setLogo(logoUrl);
                setTitle(result.data.seoDetails.name);
            } else {
                console.log('Internal server error');
            }
        } catch (error) {
            console.error('Error fetching data:', error);
        } finally {
            setLoading(false); // stop loading once data is fetched
        }
    };

    useEffect(() => {
        fetchSiteDetails();
    }, []);

    return (
        <>
            <div className='mob_header_container'>
                <div className="mobile_only">
                    <div className="mob_header_wrapper">
                        <div className="col_left">
                            {/* Conditional rendering based on the loading state */}
                            <Link to="/">
                                {loading ? (
                                    <img src={config.backEndBaseUrl + config.placeHolderImage} className="brand_logo" alt="brand_logo" />
                                ) : (
                                    <img src={logo} className='brand_logo' alt="Brand Logo" />
                                )}
                            </Link>
                            <h1 className='brand_name'>{title}</h1>
                        </div>
                        <div className="col_right">
                            {/* Share icon functionality */}
                            <button onClick={() => handleShare()}>
                                <img src={share_icon} className='icon' alt="share_icon" />
                            </button>

                            {/* Call icon functionality */}
                            <a href="tel:+1234567890">
                                <img src={call_icon} className='icon call_icon' alt="call_icon" />
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default HomeMobHeader;
