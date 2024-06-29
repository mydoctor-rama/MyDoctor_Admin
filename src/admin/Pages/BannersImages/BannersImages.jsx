import React, { useState, useEffect, useMemo } from 'react';
import SectionMenuLeft from '../../components/SectionMenuLeft/SectionMenuLeft';
import BreadCrumbs from '../../components/BreadCrumbs/BreadCrumbs';
import { AdminSidebarContext } from '../../../context/adminSidebarContext';
import { useContext } from 'react';
import AllDataTable from './AllDataTable';
import { config } from '../../../config';
import { Link } from 'react-router-dom';
import { useParams } from 'react-router-dom';


const BannersImages = () => {
    const { uid } = useParams();
    const { isSidebar } = useContext(AdminSidebarContext);
    const [bannersImagesCount, setbannersImagesCount] = useState(0);

    const getBannerImages = async () => {
        try {
            const response = await fetch(`${config.backEndBaseUrl}api/banner/images/list/${uid}`, {
                headers: {
                    'Content-Type': 'application/json',
                },
                method: 'GET',
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const result = await response.json();
            if (!result.status) {
                throw new Error(`Error: ${result.message}`);
            } else {
                setbannersImagesCount(result.data.length);
                console.log(result)
            }
        } catch (error) {
            console.error('Fetching categories failed', error);
        }
    };

    useEffect(() => {
        getBannerImages();
    }, []);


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
                                                <span style={{ marginRight: 40 }}>Banner Images Count : <b>{bannersImagesCount}</b></span>
                                                <Link to={`/admin/banner/image/add/${uid}`}>
                                                    <button className='btn btn-lg btn-success' style={{ marginRight: 40, padding: 15 }}>
                                                        Add Banner Image
                                                    </button>
                                                </Link>
                                            </h3>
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
