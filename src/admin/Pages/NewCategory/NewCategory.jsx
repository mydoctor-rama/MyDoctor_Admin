import React from 'react';
import Preload from '../../components/Preload';
import SectionMenuLeft from '../../components/SectionMenuLeft';
import Header from '../../components/Navbar';
import BreadCrumbs from '../../components/BreadCrumbs';
import Footer from '../../components/Footer';
import CategoryForm from './CategoryForm';


function NewCategory() {

  return (
    <>
      <div class="body">

        {/*  #wrapper  */}
        <div id="wrapper">
          {/*  #page  */}
          <div id="page" class="">
            {/*  layout-wrap  */}
            <div class="layout-wrap">
              <Preload/>
              <SectionMenuLeft/>
              {/*  /section-menu-left  */}
              {/*  section-content-right  */}
              <div class="section-content-right">
                <Header/>
                {/*  main-content  */}
                <div class="main-content">
                  {/*  main-content-wrap  */}
                  <div class="main-content-inner">
                    {/*  main-content-wrap  */}
                    <div class="main-content-wrap">
                      <div class="flex items-center flex-wrap justify-between gap20 mb-27">
                        <h3>Category infomation</h3>
                        <BreadCrumbs/>
                      </div>
                      {/*  new-category  */}
                      <CategoryForm/>
                      {/*  /new-category  */}
                    </div>
                    {/*  /main-content-wrap  */}
                  </div>
                  {/*  /main-content-wrap  */}
                  {/*  bottom-page  */}
                  <Footer/>
                  {/*  /bottom-page  */}
                </div>
                {/*  /main-content  */}
              </div>
              {/*  /section-content-right  */}
            </div>
            {/*  /layout-wrap  */}
          </div>
          {/*  /#page  */}
        </div>
        {/*  /#wrapper  */}
      </div>

    </>
  )
}

export default NewCategory