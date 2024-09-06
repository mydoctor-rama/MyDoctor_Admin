import React from 'react';
import "./HomeBanner3Rectangle.css";
import "./mediaQuery.css";
import { config } from '../../../../../config';

function HomeBanner3Rectangle({ banner }) {
  
  const getYoutubeEmbedUrl = (youtubeLink) => {
    const videoId = youtubeLink.split('v=')[1];
    return `https://www.youtube.com/embed/${videoId}`;
  };

  return (
    <div className="home-rect-banner3-container">
      {
        banner.banners[0].youtube_link ? (
          <iframe
            width="100%"
            height="200"
            src={getYoutubeEmbedUrl(banner.banners[0].youtube_link)}
            title={banner.banners[0].title || "YouTube Video"}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        ) : (
          <img src={config.backEndBaseUrl + banner.banners[0].path} alt={banner.banners[0].title || "Banner"} />
        )
      }
    </div>
  );
}

export default HomeBanner3Rectangle;
