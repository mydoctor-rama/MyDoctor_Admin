import React, { useState, useEffect, useContext, useMemo } from 'react';
import SectionMenuLeft from '../../components/SectionMenuLeft/SectionMenuLeft';
import { AdminSidebarContext } from '../../../context/adminSidebarContext';
import { config } from '../../../config';
import { Link } from 'react-router-dom';
import { CategoryRoundIcon, DynamicFaIcon } from '../../components/CategoryIcon/CategoryIcon';
import { FaEdit, FaRegTrashAlt, FaEye } from "react-icons/fa";
import ReactTable from '../../components/ReactTable/ReactTable.jsx';
import { confirmAlert } from 'react-confirm-alert';
import 'react-confirm-alert/src/react-confirm-alert.css'; // Import css
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import "./NotificationVendor.css"

function NotificationVendor() {
    const { isSidebar } = useContext(AdminSidebarContext);
    const [startDate, setStartDate] = useState(null);
    const [endDate, setEndDate] = useState(null);
    const [isClearBtnShown, setIsClearBtnShown] = useState(false);

    const hideClearBtn = () => {
        setIsClearBtnShown(false)
        setStartDate(null)
        setEndDate(null)
    }
    const handleStartDateChange = (date) => {
        setStartDate(date);
    };

    const handleEndDateChange = (date) => {
        setEndDate(date);
    };  
    return (
        <div className="body">
            <ToastContainer />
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
                                                <span style={{ marginRight: 40 }}>All Notification Count : <b>{`0`}</b></span>
                                            </h3>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '30px', flexWrap: 'wrap' }}>
                                                <Link to="/vendor/notification/add">
                                                    <button className='btn btn-lg btn-success' style={{ width: 'fit-content', padding: '10px 15px', fontSize: '14px' }}>
                                                        Add Notification
                                                    </button>
                                                </Link>
                                                <div style={{
                                                    display: 'flex',
                                                    fontSize: '13px',
                                                    alignItems: 'center',
                                                    gap: '10px',
                                                    zIndex: '10',
                                                    outline: '1px solid lightgray',
                                                    padding: '10px',
                                                    borderRadius: '5px',
                                                    flexWrap: 'wrap'
                                                }}>
                                                    <DatePicker
                                                        id="startDate"
                                                        selected={startDate}
                                                        onChange={handleStartDateChange}
                                                        dateFormat="dd MMM yyyy"
                                                        placeholderText="Start Date"
                                                        autoComplete='off'
                                                    />
                                                    <DatePicker
                                                        id="endDate"
                                                        selected={endDate}
                                                        onChange={handleEndDateChange}
                                                        dateFormat="dd MMM yyyy"
                                                        placeholderText="End Date"
                                                        autoComplete='off'
                                                    />
                                                    {
                                                        isClearBtnShown
                                                        &&
                                                        <button
                                                            className='btn btn-lg btn-dark'
                                                            style={{ width: 'fit-content', padding: '10px 15px', fontSize: '14px' }}
                                                            onClick={() => hideClearBtn()}
                                                        >
                                                            Clear
                                                        </button>
                                                    }
                                                </div>
                                            </div>
                                        </div>
                                        {/* <ReactTable columns={columns} data={categoryList} /> */}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default NotificationVendor