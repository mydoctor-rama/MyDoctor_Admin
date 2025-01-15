import React, { useEffect, useMemo, useState, useContext } from 'react';
import './Orders.css';
import ReactTable from '../../../../components/ReactTable/ReactTable.jsx';
import DatePicker from "react-datepicker"; // Import DatePicker component
import "react-datepicker/dist/react-datepicker.css"; // Import DatePicker styles
import { config } from '../../../../../config.js';
import { useParams } from 'react-router-dom';

const Orders = () => {
    const [orders, setOrders] = useState([]);
    const [startDate, setStartDate] = useState(null);
    const [endDate, setEndDate] = useState(null);
    const [isLoading, setIsLoading] = useState(true); // Initialize loading state
    const { uid } = useParams()

    const fetchOrders = async (storeId) => {
        setIsLoading(true); // Set loading to true when fetching starts
        try {
            const response = await fetch(`${config.backEndBaseUrl}api/user/order/list?s=${storeId}`, {
                headers: {
                    'Content-Type': 'application/json',
                },
                method: 'GET',
            });
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const result = await response.json();
            setOrders(result.data);
        } catch (error) {
            console.error('Fetching orders failed', error);
        } finally {
            setIsLoading(false); // Set loading to false when fetching ends
        }
    };

    const updateOrderStatus = async (orderId, newStatus) => {
        try {
            const response = await fetch(`${config.backEndBaseUrl}api/user/order/update/status/${orderId}`, {
                headers: {
                    'Content-Type': 'application/json',
                },
                method: 'PUT',
                body: JSON.stringify({ status: newStatus }),
            });
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            setOrders(prevOrders =>
                prevOrders.map(order =>
                    order.uid === orderId ? { ...order, status: newStatus } : order
                )
            );
        } catch (error) {
            console.error('Updating order status failed', error);
        }
    };

    useEffect(() => {
        fetchOrders(uid);
    }, [uid]);

    const columns = useMemo(
        () => [
            {
                accessorKey: 'uid',
                header: 'Order ID',
            },
            {
                accessorKey: 'created_at',
                header: 'Date',
                Cell: ({ cell }) => {
                    const dateValue = new Date(cell.getValue());
                    const formattedDate = new Intl.DateTimeFormat('en-US', {
                        day: '2-digit',
                        month: 'short',
                        year: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                        hour12: true
                    }).format(dateValue);

                    return formattedDate; // e.g., "10 Jan 2025, 1:52 PM"
                }
            },            
            {
                accessorKey: 'product.name',
                header: 'Product Name',
            },
            {
                accessorKey: 'user.user_name',
                header: 'Customer Name',
            },
            {
                accessorKey: 'user.phone',
                header: 'Contact',
            },
            {
                accessorKey: 'user.address.city',
                header: 'City',
            },

            {
                accessorKey: 'status',
                header: 'Status',
                Cell: ({ row }) => (
                    <select
                        value={row.original.status}
                        onChange={(e) => updateOrderStatus(row.original.uid, e.target.value)}
                        className='border-success'
                    >
                        <option value="placed">Placed</option>
                        <option value="accepted">Accepted</option>
                        <option value="on the way">On The Way</option>
                        <option value="delivered">Delivered</option>
                        <option value="rejected">Rejected</option>
                        <option value="canceled">canceled</option>
                    </select>
                ),
            },
            {
                accessorKey: 'qty',
                header: 'Quantity',
            },
            {
                accessorKey: 'product.selling_price',
                header: 'Selling Price',
                Cell: ({ cell }) => `₹${cell.getValue()}`,
            },
        ],
        []
    );

    return (
        <>
            <div className="wg-box wg-box-container">
                <div className="section-content-right">
                    <div className="flex items-center flex-wrap justify-between gap20 mb-27">
                        <h3>Orders</h3>
                    </div>
                    {
                        isLoading ? (
                            <div className="preloader">
                                <div className="spinner"></div>
                            </div>
                        ) : (
                            <>
                                {/* <div className="date-filter">
                                    <DatePicker
                                        selected={startDate}
                                        onChange={(date) => setStartDate(date)}
                                        placeholderText="From"
                                        dateFormat="MM/dd/yyyy"
                                        className="date-input"
                                    />
                                    <DatePicker
                                        selected={endDate}
                                        onChange={(date) => setEndDate(date)}
                                        placeholderText="To"
                                        dateFormat="MM/dd/yyyy"
                                        className="date-input"
                                    />
                                </div> */}
                                <ReactTable columns={columns} data={orders} />
                            </>
                        )}
                </div>
            </div>
        </>
    );
};

export default Orders;