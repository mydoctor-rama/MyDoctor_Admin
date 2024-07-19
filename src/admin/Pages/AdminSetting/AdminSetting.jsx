import React, { useState, useContext } from 'react';
import SectionMenuLeft from '../../components/SectionMenuLeft/SectionMenuLeft';
// import BreadCrumbs from '../../components/BreadCrumbs/BreadCrumbs';
import AccountForm from './AdminAccount/AccountForm';
import AboutUsForm from './AboutUs/AboutUsForm';
import { AdminSidebarContext } from '../../../context/adminSidebarContext';

function AdminSetting() {
    const { isSidebar } = useContext(AdminSidebarContext);
    const [activeTab, setActiveTab] = useState('account');

    const handleTabClick = (tab) => {
        setActiveTab(tab);
    };

    const tabStyle = {
        cursor: 'pointer',
        padding: '12px 17px',
        marginBottom: '0px',
        borderTopLeftRadius: '11px',
        borderTopRightRadius: '11px',
        backgroundColor: '#f1f1f1',
    };

    const activeTabStyle = {
        ...tabStyle,
        backgroundColor: '#cccccc',
    };

    const inactiveTabStyle = {
        ...tabStyle,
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
                                    <div className="main-content-inner" >
                                        <div className="flex items-center flex-wrap" style={{ backgroundColor: '#f1f1f1', borderTopRightRadius: '12px', borderTopLeftRadius: '12px', border: '1px solid #cccccc', boxShadow: '0px 4px 24px 2px rgba(20, 25, 38, 0.05)'}}>
                                            <h3 onClick={() => handleTabClick('account')} style={activeTab === 'account' ? activeTabStyle : inactiveTabStyle}>Account</h3>
                                            <h3 onClick={() => handleTabClick('about')} style={activeTab === 'about' ? activeTabStyle : inactiveTabStyle}>About Us</h3>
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

export default AdminSetting;
