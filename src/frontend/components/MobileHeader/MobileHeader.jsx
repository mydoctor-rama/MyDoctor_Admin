import React from 'react';
import './MobileHeader.css';
import arrow_back from '../Assets/Images/arrow_back.png';
import share from '../Assets/Images/share.png';
import { useNavigate } from 'react-router-dom';
import { FaEye } from 'react-icons/fa6';


const MobileHeader = ({ title, shareCount, views }) => {
    const navigate = useNavigate();

    const handleBackClick = () => {
        navigate(-1); // Go back to the previous page
    };

    const handleShareClick = () => {
        const shareData = {
            title: 'Check out this app!',
            text: 'I found this amazing app that you might like!',
            url: 'https://play.google.com/store/apps/details?id=com.adilabad.app&hl=en_IN', // Replace with your app's URL
        };

        if (navigator.share) {
            navigator.share(shareData)
                .then(() => console.log('Share successful'))
                .catch((error) => console.error('Error sharing:', error));
        } else {
            // Fallback for browsers that do not support the Web Share API
            alert('Sharing is not supported in this browser. Copy the link: ' + shareData.url);
        }
    };

    return (
        <div className='mob_header'>
            <div className="header-left">
                <button onClick={handleBackClick} className="back-button">
                    <img src={arrow_back} alt="back_arrow" />
                </button>
                <span>
                    <h3 className='header-left-title'>{title ? title : "Category"}</h3>
                    <span content='views' style={{ fontSize: '12px', color: '#fff', marginBottom: '4px', marginLeft: '8px' }}> <FaEye /> {views} views </span>
                </span>
            </div>
            <div className="header-right">
                <img src={share} alt="Share" onClick={handleShareClick} style={{ cursor: 'pointer' }} />
                <span style={{ fontSize: '12px', color: '#fff', marginBottom: '4px', marginLeft: '5px' }}>{shareCount}</span>
            </div>
        </div>
    );
}

export default MobileHeader;