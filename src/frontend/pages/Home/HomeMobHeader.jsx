import React from 'react'
import { Link } from 'react-router-dom';
import { config } from '../../../config';
import './HomeMobHeader.css'


function HomeMobHeader() {
    const { frontEndBaseUrl } = config;

    return (
        <>
            <div className='mob_header_container'>
                <div className="mobile_only">
                    <div className="mob_header_wrapper">
                        <div className="col_left">
                            <Link to="/"><img src={`${frontEndBaseUrl}frontendAssets/brand_logo.png`} className='brand_logo' alt="brand_logo" /></Link>
                            <h1 className='brand_name'>Adilabad App</h1>
                        </div>
                        <div className="col_right">
                            <Link to="/"><img src={`${frontEndBaseUrl}frontendAssets/share_icon.png`} className='icon' alt="share_icon" /></Link>
                            <Link to="/"><img src={`${frontEndBaseUrl}frontendAssets/call_icon.png`} className='icon call_icon' alt="call_icon" /></Link>
                        </div>
                    </div>
                </div>
            </div>

        </>
    )
}

export default HomeMobHeader