import React from 'react';
import './Dashboard.css'
import SectionMenuLeft from '../../components/SectionMenuLeft/SectionMenuLeft';
import TopDefaultCharts from './TopDefaultCharts';
import ProductOverview from './ProductOverview';
import Users from './Users';
import Vendor from './Vendor';
import CustomerGrowth from './CustomerGrowth';
import Revenue from './Revenue';
import { AdminSidebarContext } from '../../../context/adminSidebarContext';
import { useContext } from 'react';

function Dashboard() {
  const { isSidebar } = useContext(AdminSidebarContext);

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
                    <Users />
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

export default Dashboard