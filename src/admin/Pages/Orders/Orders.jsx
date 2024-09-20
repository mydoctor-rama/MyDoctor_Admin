import React, { useEffect, useMemo, useState } from 'react';
import './Orders.css';
import ReactTable from '../../components/ReactTable/ReactTable.jsx';
import SectionMenuLeft from '../../components/SectionMenuLeft/SectionMenuLeft';
import { AdminSidebarContext } from '../../../context/adminSidebarContext';
import { useContext } from 'react';
import DatePicker from "react-datepicker"; // Import DatePicker component
import "react-datepicker/dist/react-datepicker.css"; // Import DatePicker styles
import { config } from '../../../config.js';

const Orders = () => {
	const { isSidebar } = useContext(AdminSidebarContext);
	const [orders, setOrders] = useState([]);
	const [startDate, setStartDate] = useState(null);
	const [endDate, setEndDate] = useState(null);

	const fetchOrders = async () => {
		try {
			const response = await fetch(`${config.backEndBaseUrl}api/user/order/list`, {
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
		}
	};

	const updateOrderStatus = async (orderId, newStatus) => {
		try {
			const response = await fetch(`${config.backEndBaseUrl}api/user/order/${orderId}`, {
				headers: {
					'Content-Type': 'application/json',
				},
				method: 'PUT',
				body: JSON.stringify({ status: newStatus }),
			});
			if (!response.ok) {
				throw new Error(`HTTP error! status: ${response.status}`);
			}
			// Update the order status in the local state
			setOrders(prevOrders =>
				prevOrders.map(order =>
					order.id === orderId ? { ...order, status: newStatus } : order
				)
			);
		} catch (error) {
			console.error('Updating order status failed', error);
		}
	};

	useEffect(() => {
		fetchOrders();
	}, []);

	const columns = useMemo(
		() => [
			{
				accessorKey: 'uid',
				header: 'Order ID',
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
				accessorKey: 'created_at',
				header: 'Created On',
				Cell: ({ cell }) => new Date(cell.getValue()).toLocaleDateString(),
			},
			{
				accessorKey: 'status',
				header: 'Status',
				Cell: ({ row }) => (
					<select
						value={row.original.status}
						onChange={(e) => updateOrderStatus(row.original.id, e.target.value)}
					>
						<option value="placed">Placed</option>
						<option value="initiated">Initiated</option>
						<option value="processing">Processing</option>
						<option value="delivered">Delivered</option>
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
			<div className="body">
				<div id="wrapper">
					<div id="page" className="">
						<div className="layout-wrap">
							<SectionMenuLeft />
							<div className="section-content-right">
								<div className="main-content" style={{ paddingLeft: isSidebar ? '280px' : '0px' }}>
									<div className="main-content-inner">
										<div className="flex items-center flex-wrap justify-between gap20 mb-27">
											<h3>Orders</h3>
										</div>
										<div className="date-filter">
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
										</div>

										{/* Pass orders data to ReactTable */}
										<ReactTable columns={columns} data={orders} />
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

export default Orders;