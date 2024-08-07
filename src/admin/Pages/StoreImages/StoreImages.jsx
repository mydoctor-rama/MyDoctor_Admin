import React from 'react';
import SectionMenuLeft from '../../components/SectionMenuLeft/SectionMenuLeft';
import { AdminSidebarContext } from '../../../context/adminSidebarContext';
import { useContext } from 'react';
import 'react-confirm-alert/src/react-confirm-alert.css'; // Import css
import './ToggleButton.css'
import './EditableCell.css'
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import './StoreImages.css'
import CoverImages from './CoverImages/CoverImages'
import BannerImages from './BannerImages/BannerImages';
import GallaryImages from './GallaryImages/GallaryImages';
function StoreImages() {
    const { isSidebar } = useContext(AdminSidebarContext);


    return (
        <>
            <div className="body">
                <ToastContainer />
                <div id="wrapper">
                    <div id="page" className="">
                        <div className="layout-wrap">
                            <SectionMenuLeft />
                            <div className="section-content-right">
                                <div className="main-content" style={{ paddingLeft: isSidebar ? '280px' : '0px' }}>
                                    <div className="main-content-inner">
                                        <Tabs>
                                            <TabList>
                                                <Tab>Cover Images</Tab>
                                                <Tab>Banner Images</Tab>
                                                <Tab>Gallery Images</Tab>
                                                <Tab>Logo</Tab>
                                            </TabList>
                                            <TabPanel>
                                                <CoverImages/>
                                            </TabPanel>
                                            <TabPanel>
                                                <BannerImages/>
                                            </TabPanel>
                                            <TabPanel>
                                                <GallaryImages/>
                                            </TabPanel>
                                            <TabPanel>

                                            </TabPanel>
                                        </Tabs>


                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </>
    )
}

export default StoreImages