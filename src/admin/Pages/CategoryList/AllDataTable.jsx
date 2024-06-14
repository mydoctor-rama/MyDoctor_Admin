import React, { useState, useEffect, useMemo } from 'react';
import { MaterialReactTable, useMaterialReactTable } from 'material-react-table';
import './allDataTable.css';
import { config } from '../../../config';
import { CategoryRoundIcon, DynamicFaIcon } from '../../components/CategoryIcon/CategoryIcon';





const AllDataTable = () => {
	const [categoryList, setCategoryList] = useState([]);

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
				header: 'Icon / Imaage',
				Cell: ({ cell, row }) => {
					console.log(cell.row.original)
					return (
						cell.row.original.icon_type == 'icon' ?
							<DynamicFaIcon iconName={cell.getValue()} />
							:
							<CategoryRoundIcon imgPath={config.backEndBaseUrl + cell.row.original.icon_img_path} />
					)
				}
			},
			{
				accessorKey: 'name', // Assuming 'icon' is a property in your data
				header: 'name',
			},
			{
				accessorKey: 'created_by',
				header: 'Created By',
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
