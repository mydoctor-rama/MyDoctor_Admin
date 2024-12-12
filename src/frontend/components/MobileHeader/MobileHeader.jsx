import React, { useEffect, useState } from 'react';
import './MobileHeader.css';
import arrow_back from '../Assets/Images/arrow_back.png';
import share from '../Assets/Images/share1.png';
import { useNavigate } from 'react-router-dom';
import { FaEye } from 'react-icons/fa6';


const MobileHeader = ({ title, shareCount, views, searchCount, ordersCount }) => {
    const [onlyPages, setOnlyPages] = useState(true);

    useEffect(() => {
        const urlKeywords = ['notifications', 'profile', 'history'];
        const pages = urlKeywords.some(keyword => window.location.href.includes(keyword));
        if (pages) {
            setOnlyPages(false);
        };
    }, []);

    const navigate = useNavigate();

    const handleBackClick = () => {
        navigate(-1); // Go back to the previous page
    };

    const selectDocumentTitle = () => {
        // Create a temporary input element to copy the title
        const tempInput = document.createElement('input');
        tempInput.value = document.title; // Set the input's value to the document's title
        document.body.appendChild(tempInput); // Append to the DOM
    
        // Select and copy the title
        tempInput.select();
        document.execCommand('copy'); // Copy to clipboard
    
        // Remove the temporary element
        document.body.removeChild(tempInput);
    
        // Return the document title
        return document.title;
    };


    const handleShareClick = () => {
        // Customize the message format
        const shareTitle = selectDocumentTitle();
        const shareUrl = window.location.href; // Use the current page's URL
        const customMessage = `Hi, Link: ${shareUrl}\n\nPlease reply...\n\nMessage from ${selectDocumentTitle()}`;

        const shareData = {
            title: shareTitle,
            text: customMessage,
        };

        if (navigator.share) {
            navigator.share(shareData)
                .then(() => console.log('Share successful'))
                .catch((error) => console.error('Error sharing:', error));
        } else {
            // Fallback for browsers that do not support the Web Share API
            alert('Sharing is not supported in this browser. Copy the link: ' + customMessage);
        }
    };




    return (
        <div className='mob_header'>
            <div className="header-left">
                <button onClick={handleBackClick} className="back-button">
                    <img src={arrow_back} alt="back_arrow" />
                </button>
                <span>
                    <h3 className='header-left-title' style={{ marginBottom: (onlyPages && (views > 0)) ? '-8px' : '0px' }}>{title ? title : "Category"}</h3>
                    {(onlyPages && (views > 0)) ? <span className='views' style={{ fontSize: '12px', color: '#fff', marginBottom: '4px', marginLeft: '8px' }}> <FaEye /> {views} views </span> : ""}
                    {(searchCount && (searchCount > 0)) ? <span className='views' style={{ fontSize: '12px', color: '#fff', marginBottom: '4px', marginLeft: '8px' }}> <FaEye /> {searchCount} views </span> : ""}
                    {(ordersCount && (ordersCount > 0)) ? <span className='views' style={{ fontSize: '14px', color: '#fff', marginBottom: '4px', marginLeft: '10px' }}>  {ordersCount} orders </span> : ""}
                </span>
            </div>
            <div className="header-right">
                <img src={share} alt="Share" onClick={handleShareClick} style={{ cursor: 'pointer', height: '30px', width: '30px' }} />
                {(onlyPages && (shareCount > 0)) ? <span style={{ fontSize: '12px', color: '#fff', marginBottom: '4px', marginLeft: '5px' }}>{shareCount}</span> : ''}
            </div>
        </div>
    );
}

export default MobileHeader;