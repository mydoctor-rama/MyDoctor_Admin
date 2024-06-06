import React from 'react';
import SectionMenuLeft from '../../components/SectionMenuLeft';
import Preload from '../../components/Preload';
import Header from '../../components/Navbar';
import Footer from '../../components/Footer';
import TopDefaultCharts from '../AdminHome/TopDefaultCharts';
import ProductOverview from '../AdminHome/ProductOverview';
import Vendor from '../AdminHome/Vendor';
import CustomerGrowth from '../AdminHome/CustomerGrowth';
import Revenue from '../AdminHome/Revenue';


function AdminHome() {

  return (
    <>
      {/* #wrapper */}
      <div classNameName="body">
        <div id="wrapper">
          {/*  #page  */}
          <div id="page" className="">
            {/* layout-wrap */}
            <div className="layout-wrap">
              <Preload />

              <SectionMenuLeft />

              <div className="section-content-right">
                <Header />

                {/* main-content */}
                <div className="main-content">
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

                <Footer />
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