import React from 'react'
import { Link } from 'react-router-dom';
import './HomeMobHeader.css'
import brand_logo from '../../../components/Assets/Images/brand_logo.png';
import share_icon from '../../../components/Assets/Images/share_icon.png';
import call_icon from '../../../components/Assets/Images/call_icon.png';


function HomeMobHeader() {

    return (
        <>
            <div className='mob_header_container'>
                <div className="mobile_only">
                    <div className="mob_header_wrapper">
                        <div className="col_left">
                            <Link to="/"><img src={brand_logo} className='brand_logo' alt="brand_logo" /></Link>
                            <div className='brand_name_wrapper'>
                                <h1 className='brand_name'>Adilabad App</h1>
                                <span>List your business online</span>
                            </div>
                        </div>
                        <div className="col_right">
                            <Link to="/"><img src={share_icon} className='icon' alt="share_icon" /></Link>
                            <Link to="/"><img src={call_icon} className='icon call_icon' alt="call_icon" /></Link>
                        </div>
                    </div>
                </div>
            </div>

        </>
    )
}

export default HomeMobHeader