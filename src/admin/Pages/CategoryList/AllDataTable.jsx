import React, { useState, useEffect, useMemo } from 'react';
import { MaterialReactTable, useMaterialReactTable } from 'material-react-table';
import './allDataTable.css';
import { config } from '../../../config';
import { CategoryRoundIcon, DynamicFaIcon } from '../../components/CategoryIcon/CategoryIcon';


const AllDataTable = () => {
	const [categoryList, setCategoryList] = useState([]);

	const ToggleButton = ({ uid, initialStatus }) => {
		const [status, setStatus] = useState(initialStatus);

		const handleToggleChange = async () => {
			setStatus(!status);
			// const newStatus = status === 'active' ? 'inactive' : 'active';
			// try {
			// 	const response = await fetch('/your-api-endpoint', {
			// 		method: 'POST',
			// 		headers: {
			// 			'Content-Type': 'application/json',
			// 		},
			// 		body: JSON.stringify({
			// 			uid,
			// 			status: newStatus,
			// 		}),
			// 	});
			// 	if (!response.ok) {
			// 		throw new Error('Network response was not ok');
			// 	}
			// 	setStatus(newStatus);
			// } catch (error) {
			// 	console.error('Error updating status:', error);
			// }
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
				accessorKey: 'name', // Assuming 'icon' is a property in your data
				header: 'Name',
			},
			{
				accessorKey: 'sub_categories',
				header: 'Sub-Categories',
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
		],
		[]
	);

	const table = useMaterialReactTable({
		columns,
		data: categoryList,
	});

	return (
		<div className='data_table'>
			<MaterialReactTable table={table} />
		</div>
	);
};

export default AllDataTable;
