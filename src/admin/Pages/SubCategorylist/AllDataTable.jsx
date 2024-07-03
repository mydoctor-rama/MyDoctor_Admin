import React, { useState, useEffect, useMemo } from 'react';
import { MaterialReactTable, useMaterialReactTable } from 'material-react-table';
import './allDataTable.css';
import { config } from '../../../config';
import { CategoryRoundIcon, DynamicFaIcon } from '../../components/CategoryIcon/CategoryIcon';
import { Link } from 'react-router-dom';
import { FaEdit , FaRegTrashAlt } from "react-icons/fa";
import { confirmAlert } from 'react-confirm-alert'; // Import
import 'react-confirm-alert/src/react-confirm-alert.css'; // Import css
import { useParams } from 'react-router-dom';

const AllDataTable = () => {
	const [categoryList, setCategoryList] = useState([]);
	const { uid } = useParams();

	const ToggleButton = ({ uid, initialStatus, onUpdate }) => {
		const [status, setStatus] = useState(initialStatus);

		const handleToggleChange = async () => {
			setStatus(!status);
			const newStatus = !status;
			try {
				const response = await fetch(`${config.backEndBaseUrl}api/category/update/status/${uid}`, {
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
							const response = await fetch(`${config.backEndBaseUrl}api/category/delete/${uid}`, {
								method: 'DELETE',
								headers: {
									'Content-Type': 'application/json',
								},
							});
							if (!response.ok) {
								throw new Error('Network response was not ok');
							}
							getCategories(); // Refresh data after delete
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

	const getCategories = async () => {
		try {
			const response = await fetch(uid ?`${config.backEndBaseUrl}api/category/sub-category/${uid}` :`${config.backEndBaseUrl}api/category/childrens`, {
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
				setCategoryList(result.data);
			}
		} catch (error) {
			console.error('Fetching categories failed', error);
		}
	};

	useEffect(() => {
		getCategories();
	}, []);

	const columns = useMemo(
		() => [
			{
				accessorKey: 'uid',
				header: 'Id',
				Cell: ({ row }) => row.index + 1,
			},
			{
				accessorKey: 'icon', // Assuming 'icon' is a property in your data
				header: 'Icon / Image',
				Cell: ({ cell }) => {
					const { icon_type, icon_img_path } = cell.row.original;
					return icon_type === 'icon' ? (
						<DynamicFaIcon iconName={cell.getValue()} />
					) : (
						<CategoryRoundIcon imgPath={config.backEndBaseUrl + icon_img_path} />
					);
				},
			},
			{
				// accessorKey: 'cover_image', 
				// header: 'Cover Image',
				accessorKey: 'bg_image', 
				header: 'Bg Image',
				Cell: ({ cell }) => {
					return cell.row.original.cover_img_path ? (
						<Link to={`${config.backEndBaseUrl}${cell.row.original.cover_img_path}`}>
							<img
								style={{ height: "100px", cursor: "pointer" }}
								src={`${config.backEndBaseUrl}${cell.row.original.cover_img_path}`}
							alt=''/>
						</Link>
					) : 'Unset';
				},
			},
			{
				accessorKey: 'name', // Assuming 'icon' is a property in your data
				header: 'Sub Categories Name',
			},
			{
				accessorKey: 'parent_name',
				header: 'Category',
			},
			{
				// accessorKey: 'sub_categories',
				// header: 'Sub-Categories',
				accessorKey: 'store_view',
				header: 'Store View',
				Cell: ({ cell }) => {
					return (
						<button className='btn btn-lg btn-success'>
							View {cell.getValue()}
						</button>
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
							onUpdate={getCategories} // Refresh data after status update
						/>
					);
				},
			},
			{
				accessorKey: 'created_by',
				header: 'Created By',
			},
			{
				accessorKey: 'created_at',
				header: 'Created On',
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
							<Link className='actionBtn btn btn-lg btn-dark text-light' to={`/admin/sub-category/update/${cell.row.original.uid}`}>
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
		data: categoryList,
		enableFullScreenToggle: false,
		// enableDensityToggle: false,
		enableColumnFilters: false,
		enableColumnActions: false,
		// enableHiding: false,
		enableSorting: false,
	});

	return (
		<div className='data_table'>
			<MaterialReactTable table={table} />
		</div>
	);
};

export default AllDataTable;
