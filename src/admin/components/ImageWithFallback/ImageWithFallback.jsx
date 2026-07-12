import React, { useState } from 'react';
import { config } from '../../../config';

const ImageWithFallback = ({ src, alt = "Profile Image", style, className }) => {
    const [hasError, setHasError] = useState(false);
    
    // Check if the src is just a short string (e.g., "Heart") or obviously invalid
    const isValidUrl = (url) => {
        if (!url) return false;
        if (url === "string") return false;
        if (url.startsWith('http') || url.startsWith('/')) return true;
        // If it's a very short string with no dots, it's likely just a random string
        if (url.length < 5 || !url.includes('.')) return false;
        return true;
    };

    let imageSrc = process.env.PUBLIC_URL + "/adminAssets/images/avatar/user-1.png";
    if (!hasError && isValidUrl(src)) {
        if (src.startsWith('/uploads/')) {
            // Remove trailing slash from backEndBaseUrl if exists
            const baseUrl = config.backEndBaseUrl.endsWith('/') 
                ? config.backEndBaseUrl.slice(0, -1) 
                : config.backEndBaseUrl;
            imageSrc = baseUrl + src;
        } else {
            imageSrc = src;
        }
    }

    return (
        <img 
            src={imageSrc} 
            alt={alt} 
            style={style} 
            className={className}
            onError={() => setHasError(true)} 
        />
    );
};

export default ImageWithFallback;
