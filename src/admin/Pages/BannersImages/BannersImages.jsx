import React, { useState, useEffect, useMemo } from 'react';
import SectionMenuLeft from '../../components/SectionMenuLeft/SectionMenuLeft';
import BreadCrumbs from '../../components/BreadCrumbs/BreadCrumbs';
import { AdminSidebarContext } from '../../../context/adminSidebarContext';
import { useContext } from 'react';
import AllDataTable from './AllDataTable';
import { config } from '../../../config';
import { Link } from 'react-router-dom';

const BannersImages = () => {
    const { isSidebar } = useContext(AdminSidebarContext);
    return (<>
        <>
            <div class="body">

                {/*#wrapper */}
                <div id="wrapper">
                    {/*#page */}
                    <div id="page" class="">
                        {/*layout-wrap */}
                        <div class="layout-wrap">


                            <SectionMenuLeft />

                            <div class="section-content-right">

                                {/*main-content */}
                                <div class="main-content" style={{ paddingLeft: isSidebar ? '280px' : '0px' }}>
                                    {/*main-content-wrap */}
                                    <div class="main-content-inner">
                                        <div class="flex items-center flex-wrap justify-between gap20 mb-27">
                                            <h3>
                                               
                                                <Link to="/admin/banner/add">
                                                    <button className='btn btn-lg btn-success' style={{ padding: 15 }}>
                                                        Add Banner Image
                                                    </button>
                                                </Link>

                                            </h3>

                                            <BreadCrumbs />
                                        </div>
                                        <AllDataTable />
                                        {/*main-content-wrap */}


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
    </>)

}

export default BannersImages;
