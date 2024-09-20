import React, { useMemo, useState } from 'react'
import './Vendors.css'
import ReactTable from '../../components/ReactTable/ReactTable.jsx';
import SectionMenuLeft from '../../components/SectionMenuLeft/SectionMenuLeft.jsx';
import { AdminSidebarContext } from '../../../context/adminSidebarContext.js';
import { useContext } from 'react';

const Vendors = () => {

    const { isSidebar } = useContext(AdminSidebarContext);


    const columns = useMemo(
		() => [
			{
				accessorKey: 'position',
				header: 'position',
				Cell: ({ row, cell }) => {}
			},
			{
				accessorKey: 'name',
				header: 'Store Name',
				index: 4,
			},
			{
				accessorKey: 'owner_name',
				header: 'Owner name',
			},
			{
				accessorKey: 'details',
				header: 'Contact',
				Cell: ({ row }) => {
				}
			},
			{
				accessorKey: 'address',
				header: 'Address',
				Cell: ({ row }) => {
				}
			},
			{
				accessorKey: 'categories',
				header: 'Categories',
				Cell: ({ row, cell }) => {
				},
			},
			{
				accessorKey: 'uid',
				header: 'Sub Categories',
				Cell: ({ row, cell }) => {
				},
			},
			{
				accessorKey: 'uid',
				header: 'Store Images',
				Cell: ({ cell }) => {
					
				}
			},
			{
				accessorKey: 'uid',
				header: 'Comments',
				Cell: ({ cell }) => {
				
				}
			},
			{
				accessorKey: 'created_at',
				header: 'Created On',
			},
			{
				accessorKey: 'status',
				header: 'Status',
				Cell: ({ cell }) => {
				
				},
			},
			{
				accessorKey: 'valid_till',
				header: 'Valid Till',
				Cell: ({ cell }) => {
					
				}
			},			
			{
				accessorKey: 'amount_paid',
				header: 'Amount Paid',
				Cell: ({ row, cell }) => {
			
				},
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
                                        <div className="flex items-center flex-wrap justify-between gap20 mb-27">
                                            <h3>Vendors</h3>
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