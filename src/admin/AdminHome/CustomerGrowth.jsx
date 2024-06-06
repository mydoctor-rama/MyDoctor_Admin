import React from 'react';
import { Link } from 'react-router-dom';


function CustomerGrowth() {

    return (
        <>
            <div className="wg-box">
                <div className="flex items-center justify-between">
                    <h5>Customer Growth</h5>
                    <div className="dropdown default">
                        <button className="btn btn-secondary dropdown-toggle" type="button" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                            <span className="icon-more"><i className="icon-more-horizontal"></i></span>
                        </button>
                        <ul className="dropdown-menu dropdown-menu-end">
                            <li>
                                <Link to="javascript:void(0);">This Week</Link>
                            </li>
                            <li>
                                <Link to="javascript:void(0);">Last Week</Link>
                            </li>
                        </ul>
                    </div>
                </div>
                <div id="usa-vectormap"></div>
                <div className="customer-price-item">
                    <div className="flex items-center gap20 mb-10">
                        <div className="body-text">Washington</div>
                        <div className="body-text">INR484 – INR786</div>
                    </div>
                    <div className="flex items-center gap10 flex-wrap">
                        <div className="line line-1" style={{ "width": "161px" }}></div>
                        <div className="line line-2" style={{ "width": "240px" }}></div>
                    </div>
                </div>
                <div className="customer-price-item">
                    <div className="flex items-center gap20 mb-10">
                        <div className="body-text">Oregon</div>
                        <div className="body-text">INR290 – INR590</div>
                    </div>
                    <div className="flex items-center gap10 flex-wrap">
                        <div className="line line-1" style={{ "width": "360px" }}></div>
                        <div className="line line-2" style={{ "width": "135px" }}></div>
                    </div>
                </div>
                <div className="customer-price-item">
                    <div className="flex items-center gap20 mb-10">
                        <div className="body-text">Idaho</div>
                        <div className="body-text">INR476 – INR578</div>
                    </div>
                    <div className="flex items-center gap10 flex-wrap">
                        <div className="line line-1" style={{ "width": "251px" }}></div>
                        <div className="line line-2" style={{ "width": "194px" }}></div>
                    </div>
                </div>
                <div className="customer-price-item">
                    <div className="flex items-center gap20 mb-10">
                        <div className="body-text">California</div>
                        <div className="body-text">INR526 – INR735</div>
                    </div>
                    <div className="flex items-center gap10 flex-wrap">
                        <div className="line line-1" style={{ "width": "314px" }}></div>
                        <div className="line line-2" style={{ "width": "135px" }}></div>
                    </div>
                </div>
                <div className="customer-price-item">
                    <div className="flex items-center gap20 mb-10">
                        <div className="body-text">Nevada</div>
                        <div className="body-text">INR137 – INR488</div>
                    </div>
                    <div className="flex items-center gap10 flex-wrap">
                        <div className="line line-1" style={{ "width": "228px" }}></div>
                        <div className="line line-2" style={{ "width": "177px" }}></div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default CustomerGrowth