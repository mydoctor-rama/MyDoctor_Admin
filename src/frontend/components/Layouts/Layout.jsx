import React from 'react';
import Footer from './Footer/Footer';
import Navbar from './Navbar/Navbar';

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