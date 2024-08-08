import React from 'react';
import './Footer.css'
import { Link } from 'react-router-dom';
import { CiHeart } from "react-icons/ci";

function Footer() {

    return (
        <>
            {/* bottom-page */}
            <div className="bottom-page">
                {/* <CiHeart className="heart-icon"/> */}
                <div className="body-text">Copyright © 2024 <Link to="">Quanutm Brize </Link> All rights reserved.</div>
            </div>

        </>
    )
}

export default Footer