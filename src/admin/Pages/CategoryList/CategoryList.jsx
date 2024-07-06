import React, { useState, useEffect, useContext } from 'react';
import SectionMenuLeft from '../../components/SectionMenuLeft/SectionMenuLeft';
import AllDataTable from './AllDataTable';
import { AdminSidebarContext } from '../../../context/adminSidebarContext';
import { config } from '../../../config';
import { Link } from 'react-router-dom';
import CustomSelect from '../../components/CustomSelect/CustomSelect.jsx';

function CategoryList() {
    const { isSidebar } = useContext(AdminSidebarContext);
    const [categoryCount, setCategoryCount] = useState(0);
    const [selectedOption, setSelectedOption] = useState('all'); // Initialize selectedOption

    const getCategories = async () => {
        try {
            const response = await fetch(`${config.backEndBaseUrl}api/category/parents`, {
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
                setCategoryCount(result.data.length);
            }
        } catch (error) {
            console.error('Fetching categories failed', error);
        }
    };

    useEffect(() => {
        getCategories();
    }, []);

    const options = [
        { value: 'all', label: 'All' },
        { value: 1, label: 'Active' },
        { value: 0, label: 'Deactive' },
    ];

    const handleChange = (selectedOption) => {
        setSelectedOption(selectedOption.value);
        console.log(selectedOption.value)
    };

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
                                        <div className="main-content-wrap">
                                            <div className="flex items-center flex-wrap gap20 mb-27">
                                                <h3>
                                                    <span style={{ marginRight: 40 }}>All Category Count : <b>{categoryCount}</b></span>
                                                </h3>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '30px' }}>
                                                    <Link to="/admin/category/add">
                                                        <button className='btn btn-lg btn-success' style={{ width: 'fit-content', padding: '10px 15px', fontSize: '14px' }}>
                                                            Add Category
                                                        </button>
                                                    </Link>
                                                    <CustomSelect
                                                        options={options}
                                                        onChange={handleChange} // Pass the handleChange function as a prop
                                                        value={options.find(option => option.value === selectedOption)}
                                                    />
                                                </div>
                                            </div>
                                            <AllDataTable />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default CategoryList;
