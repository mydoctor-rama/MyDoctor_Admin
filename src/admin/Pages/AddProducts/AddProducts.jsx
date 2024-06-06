import React from 'react';
import Preload from '../../components/Preload';
import SectionMenuLeft from '../../components/SectionMenuLeft';
import Header from '../../components/Navbar';
import Footer from '../../components/Footer';
import BreadCrumbs from '../../components/BreadCrumbs';
import StoreForm from './StoreForm';


function AddProducts() {


  return (
    <>
      <div class="body">

        {/*#wrapper */}
        <div id="wrapper">
          {/*#page */}
          <div id="page" class="">
            {/*layout-wrap */}
            <div class="layout-wrap">
              <Preload />

              <SectionMenuLeft />

              <div class="section-content-right">
                <Header />
                
                {/*main-content */}
                <div class="main-content">
                  {/*main-content-wrap */}
                  <div class="main-content-inner">
                    <div class="flex items-center flex-wrap justify-between gap20 mb-27">
                      <h3>Add Store</h3>

                      <BreadCrumbs />
                      
                    </div>
                    {/*main-content-wrap */}

                    <StoreForm />
                    
                  </div>
                  {/*/main-content-wrap */}
                  
                  <Footer/>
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
  )
}

export default AddProducts