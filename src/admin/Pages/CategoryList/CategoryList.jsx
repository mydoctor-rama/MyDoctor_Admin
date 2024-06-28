import React, { useState, useEffect } from 'react';
import SectionMenuLeft from '../../components/SectionMenuLeft/SectionMenuLeft';
import AllDataTable from './AllDataTable';
// import BreadCrumbs from '../../components/BreadCrumbs/BreadCrumbs';
import { AdminSidebarContext } from '../../../context/adminSidebarContext';
import { useContext } from 'react';
import { config } from '../../../config';
import { Link } from 'react-router-dom';




function CategoryList() {
	const { isSidebar } = useContext(AdminSidebarContext);
	const [categoryCount, setCategoryCount] = useState(0);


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

	return (
		<>
			<div className="body">

				{/* #wrapper */}
				<div id="wrapper">
					{/* #page */}
					<div id="page" className="">
						{/* layout-wrap */}
						<div className="layout-wrap">
							<SectionMenuLeft />

							<div className="section-content-right">
								{/* main-content */}
								<div className="main-content" style={{ paddingLeft: isSidebar ? '280px' : '0px' }}>
									{/* main-content-wrap */}
									<div className="main-content-inner">
										{/* main-content-wrap */}
										<div className="main-content-wrap">
											<div className="flex items-center flex-wrap justify-between gap20 mb-27">
												<h3>
													<span style={{marginRight : 40}}>All Category Count : <b>{categoryCount}</b></span>
													<Link to="/admin/category/add">
														<button className='btn btn-lg btn-success' style={{ marginRight: 40, padding: 15 }}>
															Add Category
														</button>
													</Link>
												</h3>
												{/* <BreadCrumbs /> */}
											</div>
											<AllDataTable />
										</div>
										{/* /main-content-wrap */}
									</div>
									{/* /main-content-wrap */}

								</div>
								{/* /main-content */}
							</div>
							{/* /section-content-right */}
						</div>
						{/* /layout-wrap */}
					</div>
					{/* /#page */}
				</div>
				{/* /#wrapper */}


			</div>
		</>
	)
}

export default CategoryList;