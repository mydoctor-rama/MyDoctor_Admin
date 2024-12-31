import React, { useContext, useEffect, useMemo, useState } from 'react'
import './AdminAbout.css'
import SectionMenuLeft from '../../components/SectionMenuLeft/SectionMenuLeft.jsx';
import { AdminSidebarContext } from '../../../context/adminSidebarContext.js';
import { Link } from 'react-router-dom';
import ReactTable from '../../components/ReactTable/ReactTable.jsx';
import { config } from '../../../config.js';

function AdminAbout() {
    const { isSidebar } = useContext(AdminSidebarContext);
    const [members, setMembers] = useState([]);

    const getTeamMembers = async () => {


        try {
            const response = await fetch(`${config.backEndBaseUrl}api/user/members`, {
                headers: {
                    'Content-Type': 'application/json',
                },
                method: 'GET',
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const result = await response.json();
            if (result.status) {
                setMembers(result.data);
            }

        } catch (error) {
            console.error('Fetching categories failed', error);
        }
    };

    useEffect(() => {
        getTeamMembers();

    }, []);

    const columns = useMemo(
        () => [
            {
                header: 'Name',
                accessorKey: 'name',
            },
            {
                header: 'Designation',
                accessorKey: 'designation',
            },
            {
                header: 'Image',
                accessorKey: 'img_path',
                Cell: ({ row }) => (
                    <img
                        src={`${config.backEndBaseUrl}${row.original.img_path}`}
                        alt="Notification"
                        style={{ width: '100px', height: '100px', objectFit: 'contain' }}
                    />
                ),
            },
        ],
        []
    );



    return (
        <>
            <div className="body">
                <div id="wrapper">
                    <div id="page" className="">
                        <div className="layout-wrap">
                            <SectionMenuLeft />
                            <div className="section-content-right">
                                <div className="main-content" style={{ paddingLeft: isSidebar ? '280px' : '0px' }}>
                                    <div className="main-content-inner">
                                        <div className="items-center flex-wrap gap20 mb-27">
                                            <h3 className="mb-5">About</h3>
                                            <Link className='btn btn-lg btn-success' to={`/admin/about/team/add`}>
                                                Add Team Member
                                            </Link>
                                        </div>
                                        <ReactTable columns={columns} data={members} />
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

export default AdminAbout