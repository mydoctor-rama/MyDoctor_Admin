import React from 'react';
import { Link } from 'react-router-dom';


function Revenue() {

    return (
        <>
            <div className="wg-box">
                <div className="flex items-center justify-between">
                    <h5>Cetagory Visits</h5>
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
                <div className="flex flex-wrap gap40">
                    <div>
                        <div className="mb-3">
                            <div className="block-legend">
                                <div className="dot t1"></div>
                                <div className="text-tiny">Category</div>
                            </div>
                        </div>
                        <div className="flex items-center gap10">
                            <h4>37,802</h4>
                            <div className="box-icon-trending up">
                                <i className="icon-trending-up"></i>
                                <div className="body-title number">0.96%</div>
                            </div>
                        </div>
                    </div>
                    <div>
                        <div className="mb-3">
                            <div className="block-legend">
                                <div className="dot t3"></div>
                                <div className="text-tiny">Sub-Category</div>
                            </div>
                        </div>
                        <div className="flex items-center gap10">
                            <h4>28,305</h4>
                            <div className="box-icon-trending up">
                                <i className="icon-trending-up"></i>
                                <div className="body-title number">0.56%</div>
                            </div>
                        </div>
                    </div>
                </div>
                <div id="line-chart-7"></div>
            </div>
        </>
    )
}

export default Revenue