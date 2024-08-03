import React, { useState, useEffect, useMemo } from 'react';
import ReactTable from '../../../components/ReactTable/ReactTable.jsx';
import { config } from '../../../../config';
import { Link } from 'react-router-dom';
import CustomSelect from '../../../components/CustomSelect/CustomSelect.jsx';
import { FaEdit, FaRegTrashAlt } from "react-icons/fa";
import { confirmAlert } from 'react-confirm-alert'; // Import
import 'react-confirm-alert/src/react-confirm-alert.css'; // Import css
import '../ToggleButton.css'
import '../EditableCell.css'
import { toast } from 'react-toastify';
import 'react-tabs/style/react-tabs.css';

function CategoryBanners() {
    const [bannersCount, setbannersCount] = useState(0);
    const [selectedOption, setSelectedOption] = useState({ value: 'all', label: 'All' });
    const [bannersList, setBannersList] = useState([]);

    const handleDelete = (uid) => {
        confirmAlert({
            title: 'Confirm to delete',
            message: 'Are you sure you want to delete this category?',
            buttons: [
                {
                    label: 'Yes',
                    onClick: async () => {
                        try {
                            const response = await fetch(`${config.backEndBaseUrl}api/banner/delete/${uid}`, {
                                method: 'DELETE',
                                headers: {
                                    'Content-Type': 'application/json',
                                },
                            });
                            if (!response.ok) {
                                throw new Error('Network response was not ok');
                            }
                            getBanners(selectedOption.value); // Refresh data after delete
                        } catch (error) {
                            console.error('Error deleting category:', error);
                        }
                    }
                },
                {
                    label: 'No',
                    onClick: () => { }
                }
            ]
        });
    };

    const getBanners = async (status) => {
        let params = '';
        if (status !== 'all') {
            params = `?status=${status}`;
        }

        console.log(`${config.backEndBaseUrl}api/banner${params}`)

        try {
            const response = await fetch(`${config.backEndBaseUrl}api/category/parents${params}`, {
                headers: {
                    'Content-Type': 'application/json',
                },
                method: 'GET',
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const result = await response.json();
            console.log(result)
            setBannersList(result.data);
            setbannersCount(result.data.length);

        } catch (error) {
            console.error('Fetching banners failed', error);
        }
    };
    const options = useMemo(() => [
        { value: 'all', label: 'All' },
        { value: 1, label: 'Active' },
        { value: 0, label: 'Deactive' },
    ], []);


    const columns = useMemo(
        () => [
            {
                accessorKey: 'name',
                header: `Category Name `,
            },
            {
                accessorKey: 'created_at',
                header: 'Created On',
            },
            {
                accessorKey: 'banners',
                header: 'Banners',
                Cell: ({ cell }) => {
                    return (
                        <Link className='btn btn-lg btn-success' to={`/admin/category/banner/image/${cell.row.original.uid}`}>
                            View Images ({cell.row.original.banner_count})
                        </Link>
                    );
                },
            },
            {
                accessorKey: 'banners',
                header: 'Banners',
                Cell: ({ cell }) => {
                    return (
                        <Link className='btn btn-lg btn-success' to={`/admin/category/banner/add/${cell.row.original.uid}`}>
                            Add Banner 
                        </Link>
                    );
                },
            },
        ],
        [selectedOption.value, bannersList]
    );

    useEffect(() => {
        getBanners(selectedOption.value);
    }, [selectedOption.value]);


    const handleChange = (selectedOption) => {
        setSelectedOption(selectedOption); // set selectedOption directly, no need for selectedOption.value
        getBanners(selectedOption.value)
    };

    return (
        <>

            <div className="main-content-wrap">
                <div className="flex items-center flex-wrap gap20 mb-27">
                    <h3>
                        <span style={{ marginRight: 40 }}>All Category Count : <b>{bannersCount}</b></span>
                    </h3>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '30px' }}>
                        {/* <Link to="/admin/category/banner/add/">
                            <button className='btn btn-lg btn-success' style={{ width: 'fit-content', padding: '10px 15px', fontSize: '14px' }}>
                                Add Banners
                            </button>
                        </Link> */}
                       
                    </div>
                </div>
                <ReactTable columns={columns} data={bannersList} />
            </div>


        </>
    )
}

export default CategoryBanners