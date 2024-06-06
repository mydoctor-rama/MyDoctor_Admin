import React from 'react';
import { Link } from 'react-router-dom';


function Footer() {

    return (
        <>
            {/* bottom-page */}
            <div className="bottom-page">
                <div className="body-text">Copyright © 2024 Remos. Developed with</div>
                <i className="icon-heart"></i>
                <div className="body-text">by <Link to="">Quanutm Brize </Link> All rights reserved.</div>
            </div>

        </>
    )
}

export default Footer