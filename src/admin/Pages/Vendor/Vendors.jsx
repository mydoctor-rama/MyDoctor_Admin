import React, { useMemo, useState } from 'react'
import ReactTable from '../../components/ReactTable/ReactTable.jsx';
import SectionMenuLeft from '../../components/SectionMenuLeft/SectionMenuLeft.jsx';
import { AdminSidebarContext } from '../../../context/adminSidebarContext.js';
import { useContext } from 'react';
import { Link } from 'react-router-dom';

const Vendors = () => {

    const { isSidebar } = useContext(AdminSidebarContext);


    const columns = useMemo(
		() => [
			{
				accessorKey: 'name',
				header: 'User',
			},
			{
				accessorKey: 'name',
				header: 'Phone',
			},
			{
				accessorKey: 'name',
				header: 'Message',
			},
			{
				accessorKey: 'created_at',
				header: 'Created On',
			},
		],
		[]
	);

    return (


        <>
            <div className="body">

                {/* #wrapper */}
                <div id="wrapper">
                    {/* #page */}
                    <div id="page" className="">
                        {/* layout-wrap */}
                        <div className="layout-wrap">
                            <SectionMenuLeft />

                            <div className="section-content-right">
                                {/* main-content */}
                                <div className="main-content" style={{ paddingLeft: isSidebar ? '280px' : '0px' }}>
                                    {/* main-content-wrap */}
                                    <div className="main-content-inner">
                                        <div className=" items-center flex-wrap gap20 mb-27">
											<h3 className="mb-5">Vendors</h3>
											<div className="mt-5" style={{ display: 'flex', alignItems: 'center', gap: '30px', flexWrap: 'wrap' }}>
												<Link to={`/admin/vendors/add`}>
													<button className='btn btn-lg btn-success' style={{ padding: '10px 15px', fontSize: '14px' }}>
														Add Vendor
													</button>
												</Link>
											</div>
                                        </div>
                                        <ReactTable columns={columns} data={''} />
                                        {/* /main-content-wrap */}
                                    </div>
                                    {/* /main-content-wrap */}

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


            </div>
        </>
    )
}
export default Vendors