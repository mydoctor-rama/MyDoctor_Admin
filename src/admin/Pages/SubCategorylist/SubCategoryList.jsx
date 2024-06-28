import React, { useState, useEffect } from 'react';
import SectionMenuLeft from '../../components/SectionMenuLeft/SectionMenuLeft';
// import BreadCrumbs from '../../components/BreadCrumbs/BreadCrumbs';
import AllDataTable from './AllDataTable';
import { AdminSidebarContext } from '../../../context/adminSidebarContext';
import { useContext } from 'react';
import { config } from '../../../config';
import { useParams } from 'react-router-dom';
import { Link } from 'react-router-dom';


function SubCategoryList() {
	const { isSidebar } = useContext(AdminSidebarContext);
	const [subCategoryCount, setSubCategoryCount] = useState(0);
	const { uid } = useParams();

	const getCategories = async () => {
		try {
			const response = await fetch(uid ? `${config.backEndBaseUrl}api/category/sub-category/${uid}` : `${config.backEndBaseUrl}api/category/childrens`, {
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
				setSubCategoryCount(result.data.length);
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

				{/*  #wrapper */}
				<div id="wrapper">
					{/*  #page */}
					<div id="page" className="">
						{/*  layout-wrap */}
						<div className="layout-wrap">

							<SectionMenuLeft />
							<div className="section-content-right">
								{/*  main-content */}
								<div className="main-content" style={{ paddingLeft: isSidebar ? '280px' : '0px' }}>
									{/*  main-content-wrap */}
									<div className="main-content-inner">
										{/*  main-content-wrap */}
										<div className="main-content-wrap">
											<div className="flex items-center flex-wrap justify-between gap20 mb-27">
												<h3>
													<span style={{ marginRight: 40}}>Sub Category Count : <b>{subCategoryCount}</b></span>
													<Link to="/admin/sub-category/add">
														<button className='btn btn-lg btn-success' style={{ padding: 15 }}>
															Add Sub Category
														</button>
													</Link>
												</h3>

												{/* <BreadCrumbs /> */}
											</div>
											{/*  all-category */}
											<div className="wg-box">
												<AllDataTable />
											</div>
											{/*  /all-category */}
										</div>
										{/*  /main-content-wrap */}
									</div>
									{/*  /main-content-wrap */}
								</div>
								{/*  /main-content */}
							</div>
							{/*  /section-content-right */}
						</div>
						{/*  /layout-wrap */}
					</div>
					{/*  /#page */}
				</div>
				{/*  /#wrapper */}


			</div>

		</>
	)
}

export default SubCategoryList