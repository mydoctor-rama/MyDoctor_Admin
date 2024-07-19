import React, { useState, useEffect, useMemo } from 'react';
import SectionMenuLeft from '../../components/SectionMenuLeft/SectionMenuLeft';
import { AdminSidebarContext } from '../../../context/adminSidebarContext';
import { useContext } from 'react';
import ReactTable from '../../components/ReactTable/ReactTable.jsx';
import { config } from '../../../config';
import { Link } from 'react-router-dom';
import CustomSelect from '../../components/CustomSelect/CustomSelect.jsx';
import { FaEdit, FaRegTrashAlt } from "react-icons/fa";
import { confirmAlert } from 'react-confirm-alert'; 
import 'react-confirm-alert/src/react-confirm-alert.css'; 
import './ToggleButton.css'
import './EditableCell.css'
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function StoreList() {
	const { isSidebar } = useContext(AdminSidebarContext);
	const [storesCount, setStoresCount] = useState(0);
	const [selectedOption, setSelectedOption] = useState({ value: 'all', label: 'All' });
	const [storesList, setStoresList] = useState([]);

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
							getStores(selectedOption.value); 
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

	const getStores = async (status) => {
		let params = '';
		if (status !== 'all') {
			params = `?status=${status}`;
		}

		console.log(`${config.backEndBaseUrl}api/store${params}`)

		try {
			const response = await fetch(`${config.backEndBaseUrl}api/store${params}`, {
				headers: {
					'Content-Type': 'application/json',
				},
				method: 'GET',
			});

			if (!response.ok) {
				throw new Error(`HTTP error! status: ${response.status}`);
			}

			const result = await response.json();
			setStoresList(result.data);
			setStoresCount(result.data.length);

		} catch (error) {
			console.error('Fetching banners failed', error);
		}
	};
	const options = useMemo(() => [
		{ value: 'all', label: 'All' },
		{ value: 1, label: 'Active' },
		{ value: 0, label: 'Deactive' },
	], []);

	const ToggleButton = ({ uid, initialStatus, onUpdate }) => {
		const [status, setStatus] = useState(initialStatus);

		const handleToggleChange = async () => {
			setStatus(!status);
			const newStatus = !status;
			try {
				const response = await fetch(`${config.backEndBaseUrl}api/store/update/status/${uid}`, {
					method: 'PUT',
					headers: {
						'Content-Type': 'application/json',
					},
				});
				if (!response.ok) {
					throw new Error('Network response was not ok');
				}
				setStatus(newStatus);
				if (onUpdate) onUpdate(); // Notify parent component to refresh data
			} catch (error) {
				console.error('Error updating status:', error);
			}
		};

		return (
			<div className="toggle-container" onClick={handleToggleChange}>
				<div className={`toggle-switch ${status ? 'active' : ''}`}>
					<div className="toggle-knob"></div>
				</div>
				<span className={`toggle-text ${status ? 'active' : ''}`}>{status ? 'active' : 'deactive'}</span>
			</div>
		);
	};

	const EditableCell = ({ id, initialValue, onSave, page }) => {
		const [value, setValue] = useState(initialValue);
		const [isChanged, setIsChanged] = useState(false);
		const [isLoading, setIsLoading] = useState(false);

		useEffect(() => {
			setIsChanged(value !== initialValue);
		}, [value, initialValue]);

		const handleInputChange = (e) => {
			setValue(e.target.value);
		};

		const handleSave = async () => {
			setIsLoading(true);
			await onSave(id, value, page);
			setIsLoading(false);
			setIsChanged(false);
		};

		return (
			<div className="editable-cell">
				<input
					className="editable-input"
					type="number"
					value={value}
					onChange={handleInputChange}
					disabled={isLoading}
				/>
				{isChanged && (
					<button
						className="editable-button"
						onClick={handleSave}
						disabled={isLoading}
					>
						{isLoading ? (
							<div className="spinner">
								{/* Spinner CSS here */}
							</div>
						) : (
							'Save'
						)}
					</button>
				)}
			</div>
		);
	};

	const handleSave = async (id, value, page) => {
		if (!value) {
			toast.error('Please Select a value', {
				position: 'top-center',
			});
		} else {
			try {
				const response = await fetch(`${config.backEndBaseUrl}api/store/update/rank/${id}`, {
					method: 'PUT',
					body: JSON.stringify({
						rank: value,
						page: page
					}),
					headers: {
						'Content-Type': 'application/json',
					},
				});
				if (!response.ok) {
					throw new Error(`HTTP error! status: ${response.status}`);
				}

				const result = await response.json();
				if (result.status) {
					toast.success('Position Updated', {
						position: 'top-center',
					});
					await getStores(selectedOption.value);
				}
			} catch (error) {
				console.error('Updating category rank failed', error);
			}
		}
	};

	const columns = useMemo(
		() => [
			{
				accessorKey: 'position',
				header: 'Position',
				Cell: ({ row, cell }) => (
					<EditableCell
						id={row.original.uid}
						initialValue={cell.getValue()}
						onSave={handleSave}
						page={row.original.page}
					/>
				),
			},
			{
				accessorKey: 'store_name',
				header: 'Store Name',
			},
			
			{
				accessorKey: 'status',
				header: 'Status',
				Cell: ({ cell }) => {
					return (
						<ToggleButton
							uid={cell.row.original.uid}
							initialStatus={cell.getValue() === 1}
							onUpdate={() => { getStores(selectedOption.value) }} // Refresh data after status update
						/>
					);
				},
			},
			{
				accessorKey: 'uid',
				header: 'action',
				Cell: ({ cell }) => {
					return (
						<>
							<div
								className='actionBtn btn btn-lg btn-danger m-2'
								onClick={() => handleDelete(cell.row.original.uid)}>
								<FaRegTrashAlt />
							</div>
							<Link className='actionBtn btn btn-lg btn-dark text-light' to={`/admin/banner/update/${cell.row.original.uid}`}>
								<FaEdit />
							</Link>
						</>
					);
				},
			}
		],
		[selectedOption.value, storesList]
	);

	useEffect(() => {
		getStores(selectedOption.value);
	}, [selectedOption.value]);


	const handleChange = (selectedOption) => {
		setSelectedOption(selectedOption); // set selectedOption directly, no need for selectedOption.value
		getStores(selectedOption.value)
	};

	return (
		<>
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
													<span style={{ marginRight: 40 }}>All Store Count : <b>{storesCount}</b></span>
												</h3>
												<div style={{ display: 'flex', alignItems: 'center', gap: '30px' }}>
													<Link to="/admin/store/add">
														<button className='btn btn-lg btn-success' style={{ width: 'fit-content', padding: '10px 15px', fontSize: '14px' }}>
															Add Stores
														</button>
													</Link>
													<CustomSelect
														options={options}
														onChange={handleChange}
														value={options.find(option => option.value === selectedOption.value)}
													/>
												</div>
											</div>
											<ReactTable columns={columns} data={storesList} />
										</div>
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

export default StoreList