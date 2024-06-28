import React, { useState, useEffect, useMemo } from 'react';
import { MaterialReactTable, useMaterialReactTable } from 'material-react-table';
import './allDataTable.css';
import { config } from '../../../config';
import { CategoryRoundIcon, DynamicFaIcon } from '../../components/CategoryIcon/CategoryIcon';
import { Link } from 'react-router-dom';
import { FaEdit, FaRegTrashAlt } from "react-icons/fa";
import { confirmAlert } from 'react-confirm-alert'; // Import
import 'react-confirm-alert/src/react-confirm-alert.css'; // Import css
import { useParams } from 'react-router-dom';


const AllDataTable = () => {
	const { uid } = useParams();

	const [bannersImagesList, setBannersImagesList] = useState([]);

	const ToggleButton = ({ uid, initialStatus, onUpdate }) => {
		const [status, setStatus] = useState(initialStatus);

		const handleToggleChange = async () => {
			setStatus(!status);
			const newStatus = !status;
			try {
				const response = await fetch(`${config.backEndBaseUrl}api/banner/update/status/${uid}`, {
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
							getBannerImages(); // Refresh data after delete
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
	const getBannerImages = async () => {
		try {
			const response = await fetch(`${config.backEndBaseUrl}api/banner/images/${uid}`, {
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
				setBannersImagesList(result.data);
				console.log(result)
			}
		} catch (error) {
			console.error('Fetching categories failed', error);
		}
	};

	useEffect(() => {
		getBannerImages();
	}, []);

	const columns = useMemo(
		() => [
			{
				accessorKey: 'uid',
				header: 'Id',
			},
			{
				accessorKey: 'title', 
				header: 'Title',
			},
			{
				accessorKey: 'type', 
				header: 'Type',
			},
			{
				accessorKey: 'position', 
				header: 'Position',
			},
			{
				accessorKey: 'banners',
				header: 'Banners',
				Cell: ({ cell }) => {
					return (
						<Link className='btn btn-lg btn-success' to={`/admin/banner/iamges/${cell.row.original.uid}`}>
							View Images
						</Link>
					);
				},
			},
			{
				accessorKey: 'status',
				header: 'Status',
				Cell: ({ cell }) => {
					return (
						<ToggleButton
							uid={cell.row.original.uid}
							initialStatus={cell.getValue()}
							onUpdate={getBannerImages} // Refresh data after status update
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
							<Link className='actionBtn btn btn-lg btn-dark text-light' to={`/admin/category/update/${cell.row.original.uid}`}>
								<FaEdit />
							</Link>
						</>
					);
				},
			}
		],
		[]
	);

	const table = useMaterialReactTable({
		columns,
		data: bannersImagesList,
	});

	return (
		<div className='data_table'>
			<MaterialReactTable table={table} />
		</div>
	);
};

export default AllDataTable;
