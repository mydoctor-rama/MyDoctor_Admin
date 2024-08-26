import React from 'react';
import "./HomeBanner3Rectangle.css"
import "./mediaQuery.css"
import rectangle_banner3 from "../../../../components/Assets/Images/rectangle_banner3.png";
import { config } from '../../../../../config';

function HomeBanner3Rectangle({ banner }) {
  return (
    <div className="home-rect-banner3-container">
      <img src={config.backEndBaseUrl + banner.banners[0].path} alt="banner" />
    </div>
  )
}

export default HomeBanner3Rectangle