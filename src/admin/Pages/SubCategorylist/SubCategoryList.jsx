import React from 'react';
import Preload from '../../components/Preload';
import SectionMenuLeft from '../../components/SectionMenuLeft';
import Header from '../../components/Navbar';
import BreadCrumbs from '../../components/BreadCrumbs';
import Footer from '../../components/Footer';
import TableTopSection from './TableTopSection';
import DataTable from './DataTable';
import TableBottomSection from './TableBottomSection';


function SubCategoryList() {

  return (
    <>
      <div className="body">

        {/*  #wrapper */}
        <div id="wrapper">
          {/*  #page */}
          <div id="page" className="">
            {/*  layout-wrap */}
            <div className="layout-wrap">
              <Preload/>
              <SectionMenuLeft/>
              <div className="section-content-right">
                <Header/>
                {/*  main-content */}
                <div className="main-content">
                  {/*  main-content-wrap */}
                  <div className="main-content-inner">
                    {/*  main-content-wrap */}
                    <div className="main-content-wrap">
                      <div className="flex items-center flex-wrap justify-between gap20 mb-27">
                        <h3>All sub category</h3>
                        <BreadCrumbs/>
                      </div>
                      {/*  all-category */}
                      <div className="wg-box">
                        <TableTopSection/>
                        <DataTable/>
                        <div className="divider"></div>
                        <TableBottomSection/>
                      </div>
                      {/*  /all-category */}
                    </div>
                    {/*  /main-content-wrap */}
                  </div>
                  {/*  /main-content-wrap */}
                  {/*  bottom-page */}
                  <Footer/>
                  {/*  /bottom-page */}
                </div>
                {/*  /main-content */}
              </div>
              {/*  /section-content-right */}
            </div>
            {/*  /layout-wrap */}
          </div>
          {/*  /#page */}
        </div>
        {/*  /#wrapper */}


      </div>

    </>
  )
}

export default SubCategoryList