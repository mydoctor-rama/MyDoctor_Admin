import React, { useState, useContext, useRef } from 'react';
import SectionMenuLeft from '../../../components/VendorSectionMenuLeft/SectionMenuLeft';
// import BreadCrumbs from '../../components/BreadCrumbs/BreadCrumbs';
import { AdminSidebarContext } from '../../../../context/adminSidebarContext';
import './AddProduct.css'
// import { useParams } from 'react-router-dom';
import AddProductForm from './AddProductForm'
import 'react-tabs/style/react-tabs.css';

function AddProduct() {
    const { isSidebar } = useContext(AdminSidebarContext);
    // const { uid } = useParams();

    return (
        <>
            <div class="body">
                <div id="wrapper">
                    <div id="page" class="">
                        <div class="layout-wrap">
                            <SectionMenuLeft />
                            <div class="section-content-right">
                                <div class="main-content" style={{ paddingLeft: isSidebar ? '280px' : '0px' }}>
                                    <div className="main-content-inner">
                                        <div className="flex items-center flex-wrap justify-between gap20 mb-27">
                                            <h3>Add Product</h3>
                                        </div>
                                        <AddProductForm />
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
export default AddProduct