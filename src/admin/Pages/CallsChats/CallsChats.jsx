import React, { useMemo, useState, useEffect, useContext } from 'react';
import ReactTable from '../../components/ReactTable/ReactTable.jsx';
import SectionMenuLeft from '../../components/SectionMenuLeft/SectionMenuLeft.jsx';
import { AdminSidebarContext } from '../../../context/adminSidebarContext.js';
import { config } from '../../../config.js';
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import 'react-confirm-alert/src/react-confirm-alert.css';


const CallsChats = () => {
    const { isSidebar } = useContext(AdminSidebarContext);
    const [callsChats, setCallsChats] = useState([]);
    const [startDate, setStartDate] = useState(null);
    const [endDate, setEndDate] = useState(null);
    const [isClearBtnShown, setIsClearBtnShown] = useState(false);


    const fetchCallsChats = async () => {
        try {
            let url = `${config.backEndBaseUrl}api/store/leads/calls-chats`;


            const response = await fetch(url, {
                method: 'GET',
                headers: { 'Content-Type': 'application/json' },
            });

            if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

            let result = await response.json();
            let filteredCallsChats = result.data;

            if (startDate && endDate) {
                filteredCallsChats = filteredCallsChats.filter(vendor => {
                    const createdAt = new Date(vendor.created_at);
                    return createdAt >= startDate && createdAt <= endDate;
                });
            }

            filteredCallsChats.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
            setCallsChats(filteredCallsChats);
        } catch (error) {
            console.error('Error fetching vendors:', error);
        }
    };

    useEffect(() => {
        fetchCallsChats();

    }, [startDate, endDate]);

    const handleStartDateChange = (date) => {
        setStartDate(date);
        setIsClearBtnShown(true);
    };

    const handleEndDateChange = (date) => {
        setEndDate(date);
        setIsClearBtnShown(true);
    };

    const hideClearBtn = () => {
        setIsClearBtnShown(false);
        setStartDate(null);
        setEndDate(null);
        fetchCallsChats();
    };







    const columns = useMemo(
        () => [],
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
                                            <h3 className="mb-5">Vendors</h3>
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
                                                        onClick={() => hideClearBtn()}>
                                                        Clear
                                                    </button>
                                                }
                                            </div>
                                        </div>
                                        <ReactTable columns={columns} data={callsChats} />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default CallsChats;