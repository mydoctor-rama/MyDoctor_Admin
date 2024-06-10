import React from 'react';
import SectionMenuLeft from '../../components/SectionMenuLeft/SectionMenuLeft';
import Preload from '../../components/Preload/Preload';
import TopDefaultCharts from '../AdminHome/TopDefaultCharts';
import ProductOverview from '../AdminHome/ProductOverview';
import Vendor from '../AdminHome/Vendor';
import CustomerGrowth from '../AdminHome/CustomerGrowth';
import Revenue from '../AdminHome/Revenue';
import { AdminSidebarContext } from '../../../context/adminSidebarContext';
import { useContext } from 'react';

function AdminHome() {
  const { toggle, isSidebar } = useContext(AdminSidebarContext);

  return (
    <>
      {/* #wrapper */}
      <div className="body">
        <div id="wrapper">
          {/*  #page  */}
          <div id="page" className="">
            {/* layout-wrap */}
            <div className="layout-wrap">

              <SectionMenuLeft />

              <div className="section-content-right">
                {/* main-content */}
                <div className="main-content" style={{paddingLeft: isSidebar ? '280px' : '0px'}}>
                  <div className="main-content-inner">
                    <TopDefaultCharts />
                    <ProductOverview />
                    <br />
                    <br />
                    <Vendor />
                    <div className="tf-section-6 mb-30">
                      <CustomerGrowth />
                      <Revenue />
                    </div>
                  </div>
                </div>

              </div>
              {/* /main-content */}
            </div>
            {/* /section-content-right */}
          </div>
          {/* /layout-wrap */}
        </div>
        {/* /#page */}
      </div>
      {/* /#wrapper */}

    </>
  )
}

export default AdminHome