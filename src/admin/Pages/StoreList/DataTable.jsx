import React from 'react'
import { Link } from 'react-router-dom';
import './dataTable.css';


function DataTable() {
    
    return (
        <>
            <div className="flex items-center justify-between gap10 flex-wrap">
                <div className="wg-filter flex-grow">
                    <div className="show">
                        <div className="text-tiny">Showing</div>
                        <div className="select">
                            <select className="">
                                <option>10</option>
                                <option>20</option>
                                <option>30</option>
                            </select>
                        </div>
                        <div className="text-tiny">entries</div>
                    </div>
                    <form className="form-search">
                        <fieldset className="name">
                            <input type="text" placeholder="Search here..." className="" name="name" tabindex="2" value="" aria-required="true" required="" />
                        </fieldset>
                        <div className="button-submit">
                            <button className="" type="submit"><i className="icon-search"></i></button>
                        </div>
                    </form>
                </div>
                <Link className="tf-button style-1 w208" to="new-category.html"><i className="icon-plus"></i>Add new</Link>
            </div>
            <div className="wg-table table-all-category store_table">
                <ul className="table-title flex gap20 mb-14 table_heading">
                    <li>
                        <div className="body-title">Stores</div>
                    </li>
                    <li>
                        <div className="body-title">Add date</div>
                    </li>
                    <li>
                        <div className="body-title">Action</div>
                    </li>
                </ul>
                <ul className="flex flex-column">
                    <li className="product-item gap14">
                        <div className="flex items-center justify-between gap80 flex-grow">
                            <div className="name">
                                <Link to="#" className="body-title-2">Store Name</Link>
                            </div>
                            <div className="body-text">20 Nov 2023</div>
                            <div className="list-icon-function">
                                <div className="item eye">
                                    <i className="icon-eye"></i>
                                </div>
                                <div className="item edit">
                                    <i className="icon-edit-3"></i>
                                </div>
                                <div className="item trash">
                                    <i className="icon-trash-2"></i>
                                </div>
                            </div>
                        </div>
                    </li>
                    <li className="product-item gap14">
                        <div className="flex items-center justify-between gap80 flex-grow">
                            <div className="name">
                                <Link to="#" className="body-title-2">Store Name</Link>
                            </div>
                            <div className="body-text">20 Nov 2023</div>
                            <div className="list-icon-function">
                                <div className="item eye">
                                    <i className="icon-eye"></i>
                                </div>
                                <div className="item edit">
                                    <i className="icon-edit-3"></i>
                                </div>
                                <div className="item trash">
                                    <i className="icon-trash-2"></i>
                                </div>
                            </div>
                        </div>
                    </li>
                    <li className="product-item gap14">
                        <div className="flex items-center justify-between gap80 flex-grow">
                            <div className="name">
                                <Link to="#" className="body-title-2">Store Name</Link>
                            </div>
                            <div className="body-text">20 Nov 2023</div>
                            <div className="list-icon-function">
                                <div className="item eye">
                                    <i className="icon-eye"></i>
                                </div>
                                <div className="item edit">
                                    <i className="icon-edit-3"></i>
                                </div>
                                <div className="item trash">
                                    <i className="icon-trash-2"></i>
                                </div>
                            </div>
                        </div>
                    </li>
                    <li className="product-item gap14">
                        <div className="flex items-center justify-between gap80 flex-grow">
                            <div className="name">
                                <Link to="#" className="body-title-2">Store Name</Link>
                            </div>
                            <div className="body-text">20 Nov 2023</div>
                            <div className="list-icon-function">
                                <div className="item eye">
                                    <i className="icon-eye"></i>
                                </div>
                                <div className="item edit">
                                    <i className="icon-edit-3"></i>
                                </div>
                                <div className="item trash">
                                    <i className="icon-trash-2"></i>
                                </div>
                            </div>
                        </div>
                    </li>
                    <li className="product-item gap14">
                        <div className="flex items-center justify-between gap80 flex-grow">
                            <div className="name">
                                <Link to="#" className="body-title-2">Store Name</Link>
                            </div>
                            <div className="body-text">20 Nov 2023</div>
                            <div className="list-icon-function">
                                <div className="item eye">
                                    <i className="icon-eye"></i>
                                </div>
                                <div className="item edit">
                                    <i className="icon-edit-3"></i>
                                </div>
                                <div className="item trash">
                                    <i className="icon-trash-2"></i>
                                </div>
                            </div>
                        </div>
                    </li>
                    <li className="product-item gap14">
                        <div className="flex items-center justify-between gap80 flex-grow">
                            <div className="name">
                                <Link to="#" className="body-title-2">Store Name</Link>
                            </div>
                            <div className="body-text">20 Nov 2023</div>
                            <div className="list-icon-function">
                                <div className="item eye">
                                    <i className="icon-eye"></i>
                                </div>
                                <div className="item edit">
                                    <i className="icon-edit-3"></i>
                                </div>
                                <div className="item trash">
                                    <i className="icon-trash-2"></i>
                                </div>
                            </div>
                        </div>
                    </li>
                    <li className="product-item gap14">
                        <div className="flex items-center justify-between gap80 flex-grow">
                            <div className="name">
                                <Link to="#" className="body-title-2">Store Name</Link>
                            </div>
                            <div className="body-text">20 Nov 2023</div>
                            <div className="list-icon-function">
                                <div className="item eye">
                                    <i className="icon-eye"></i>
                                </div>
                                <div className="item edit">
                                    <i className="icon-edit-3"></i>
                                </div>
                                <div className="item trash">
                                    <i className="icon-trash-2"></i>
                                </div>
                            </div>
                        </div>
                    </li>
                    <li className="product-item gap14">
                        <div className="flex items-center justify-between gap80 flex-grow">
                            <div className="name">
                                <Link to="#" className="body-title-2">Store Name</Link>
                            </div>
                            <div className="body-text">20 Nov 2023</div>
                            <div className="list-icon-function">
                                <div className="item eye">
                                    <i className="icon-eye"></i>
                                </div>
                                <div className="item edit">
                                    <i className="icon-edit-3"></i>
                                </div>
                                <div className="item trash">
                                    <i className="icon-trash-2"></i>
                                </div>
                            </div>
                        </div>
                    </li>
                    <li className="product-item gap14">
                        <div className="flex items-center justify-between gap80 flex-grow">
                            <div className="name">
                                <Link to="#" className="body-title-2">Store Name</Link>
                            </div>
                            <div className="body-text">20 Nov 2023</div>
                            <div className="list-icon-function">
                                <div className="item eye">
                                    <i className="icon-eye"></i>
                                </div>
                                <div className="item edit">
                                    <i className="icon-edit-3"></i>
                                </div>
                                <div className="item trash">
                                    <i className="icon-trash-2"></i>
                                </div>
                            </div>
                        </div>
                    </li>
                    <li className="product-item gap14">
                        <div className="flex items-center justify-between gap80 flex-grow">
                            <div className="name">
                                <Link to="#" className="body-title-2">Store Name</Link>
                            </div>
                            <div className="body-text">20 Nov 2023</div>
                            <div className="list-icon-function">
                                <div className="item eye">
                                    <i className="icon-eye"></i>
                                </div>
                                <div className="item edit">
                                    <i className="icon-edit-3"></i>
                                </div>
                                <div className="item trash">
                                    <i className="icon-trash-2"></i>
                                </div>
                            </div>
                        </div>
                    </li>
                </ul>
            </div>
            
            <div className="divider"></div>

            <div className="flex items-center justify-between flex-wrap gap10">
                <div className="text-tiny">Showing 10 entries</div>
                <ul className="wg-pagination">
                    <li>
                        <Link to="#"><i className="icon-chevron-left"></i></Link>
                    </li>
                    <li>
                        <Link to="#">1</Link>
                    </li>
                    <li className="active">
                        <Link to="#">2</Link>
                    </li>
                    <li>
                        <Link to="#">3</Link>
                    </li>
                    <li>
                        <Link to="#"><i className="icon-chevron-right"></i></Link>
                    </li>
                </ul>
            </div>
        </>
    )
}

export default DataTable