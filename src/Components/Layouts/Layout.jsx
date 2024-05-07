import React from 'react';
import Navbar from './Navbar/Navbar';
import Footer from './Footer/Footer';

function Layout({children}) {
    return (
        <>
            <div>{children}</div>
            <Navbar />
            <Footer />
        </>
    );
}

export default Layout;