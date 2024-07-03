import React, { useState, useContext } from 'react';
import SectionMenuLeft from '../../../components/SectionMenuLeft/SectionMenuLeft';
// import BreadCrumbs from '../../components/BreadCrumbs/BreadCrumbs';
import AccountForm from './AccountForm';
import AboutUsForm from '../AboutUs/AboutUsForm';
import { AdminSidebarContext } from '../../../../context/adminSidebarContext';

function AdminAccount() {
    const { isSidebar } = useContext(AdminSidebarContext);
    const [activeTab, setActiveTab] = useState('account');

    const handleTabClick = (tab) => {
        setActiveTab(tab);
    };

    const activeTabStyle = {
        cursor: 'pointer',
        backgroundColor: 'white',
        boxShadow: '0px 4px 6px rgba(0, 0, 0, 0.1)',
		padding: '10px 15px',
        borderRadius: '5px',
    };

    const inactiveTabStyle = {
        cursor: 'pointer',
        padding: '10px 15px',
    };

    return (
        <>
            <div className="body">
                {/*#wrapper */}
                <div id="wrapper">
                    {/*#page */}
                    <div id="page" className="">
                        {/*layout-wrap */}
                        <div className="layout-wrap">
                            <SectionMenuLeft />

                            <div className="section-content-right">
                                {/*main-content */}
                                <div className="main-content" style={{ paddingLeft: isSidebar ? '280px' : '0px' }}>
                                    {/*main-content-wrap */}
                                    <div className="main-content-inner">
                                        <div className="flex items-center flex-wrap gap10 mb-27">
                                            <h3 onClick={() => handleTabClick('account')} style={activeTab === 'account' ? activeTabStyle : inactiveTabStyle} > Account</h3>
                                            <h3 onClick={() => handleTabClick('about')} style={activeTab === 'about' ? activeTabStyle : inactiveTabStyle} > About Us </h3>
                                            {/* <BreadCrumbs /> */}
                                        </div>
                                        {/*main-content-wrap */}

                                        {activeTab === 'account' && <AccountForm />}
                                        {activeTab === 'about' && <AboutUsForm />}
                                    </div>
                                    {/*/main-content-wrap */}
                                </div>
                            </div>
                            {/*/section-content-right */}
                        </div>
                        {/*/layout-wrap */}
                    </div>
                    {/*/#page */}
                </div>
                {/*/#wrapper */}
            </div>
        </>
    );
}

export default AdminAccount;
