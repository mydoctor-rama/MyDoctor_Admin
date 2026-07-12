import React from 'react';
import './Loading.css';

const Loading = ({ message = "Loading...", fullScreen = false }) => {
    return (
        <div className={`loading-container ${fullScreen ? 'fullscreen' : 'inline'}`}>
            <div className="modern-spinner"></div>
            <div className="loading-text-modern">{message}</div>
        </div>
    );
};

export default Loading;
