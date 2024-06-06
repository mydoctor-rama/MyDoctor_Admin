import React from 'react';
import { Link } from 'react-router-dom';
import { config } from '../../../config';


function ProductOverview() {
    const { frontEndBaseUrl } = config;

    return (
        <>
            {/* product-overview */}
            <div className="main-content-wrap">
                <div className="tf-section">
                    <div className="wg-box">
                        <div className="flex items-center justify-between">
                            <h5>Orders overview</h5>
                            <div className="dropdown default">
                                <button className="btn btn-secondary dropdown-toggle" type="button" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                                    <span className="view-all">View all<i className="icon-chevron-down"></i></span>
                                </button>
                                <ul className="dropdown-menu dropdown-menu-end">
                                    <li>
                                        <Link to="javascript:void(0);">3 days</Link>
                                    </li>
                                    <li>
                                        <Link to="javascript:void(0);">7 days</Link>
                                    </li>
                                </ul>
                            </div>
                        </div>
                        <div className="wg-table table-product-overview t1">
                            <ul className="table-title flex gap20 mb-14">
                                <li>
                                    <div className="body-title">Name</div>
                                </li>
                                <li>
                                    <div className="body-title">Product/Service ID</div>
                                </li>
                                <li>
                                    <div className="body-title">Price</div>
                                </li>
                                <li>
                                    <div className="body-title">Quantity</div>
                                </li>
                                <li>
                                    <div className="body-title">Vendor</div>
                                </li>
                                <li>
                                    <div className="body-title">Customer</div>
                                </li>
                                <li>
                                    <div className="body-title">Status</div>
                                </li>
                            </ul>
                            <div className="divider mb-14"></div>
                            <ul className="flex flex-column gap10">
                                <li className="product-item gap14">
                                    <div className="image no-bg">
                                        <img src={`${frontEndBaseUrl}adminAssets/images/products/26.png`} alt="" />
                                    </div>
                                    <div className="flex items-center justify-between flex-grow gap20">
                                        <div className="name">
                                            <Link to="#" className="body-text">Dog Food, Chicken & Chicken Liver Recipe...</Link>
                                        </div>
                                        <div className="body-text">#70668</div>
                                        <div className="body-text">INR450</div>
                                        <div className="body-text">4</div>
                                        <div className="body-text">Alpha Shop</div>
                                        <div className="body-text">Sam</div>
                                        <div>
                                            <div className="block-not-available">Panding</div>
                                        </div>
                                    </div>
                                </li>
                                <li className="divider"></li>
                                <li className="product-item gap14">
                                    <div className="image no-bg">
                                        <img src={`${frontEndBaseUrl}adminAssets/images/products/27.png`} alt="products_img" />
                                    </div>
                                    <div className="flex items-center justify-between flex-grow gap20">
                                        <div className="name">
                                            <Link to="#" className="body-text">Grain Free Dry Dog Food | Rachael Ray® Nutrish®</Link>
                                        </div>
                                        <div className="body-text">#70668</div>
                                        <div className="body-text">INR450</div>
                                        <div className="body-text">4</div>
                                        <div className="body-text">Alpha Shop</div>
                                        <div className="body-text">Sam</div>
                                        <div>
                                            <div className="block-not-available">Panding</div>
                                        </div>
                                    </div>
                                </li>
                                <li className="divider"></li>
                                <li className="product-item gap14">
                                    <div className="image no-bg">
                                        <img src={`${frontEndBaseUrl}adminAssets/images/products/28.png`} alt="products_img" />
                                    </div>
                                    <div className="flex items-center justify-between flex-grow gap20">
                                        <div className="name">
                                            <Link to="#" className="body-text">Weruva Pumpkin Patch Up! Pumpkin With Ginger...</Link>
                                        </div>
                                        <div className="body-text">#70668</div>
                                        <div className="body-text">INR450</div>
                                        <div className="body-text">4</div>
                                        <div className="body-text">Alpha Shop</div>
                                        <div className="body-text">Sam</div>
                                        <div>
                                            <div className="block-available">Deliverd</div>
                                        </div>
                                    </div>
                                </li>
                                <li className="divider"></li>
                                <li className="product-item gap14">
                                    <div className="image no-bg">
                                        <img src={`${frontEndBaseUrl}adminAssets/images/products/29.png`} alt="products_img" />
                                    </div>
                                    <div className="flex items-center justify-between flex-grow gap20">
                                        <div className="name">
                                            <Link to="#" className="body-text">Milk-Bone Mini's Flavor Snacks Dog Treats, 15 Ounce </Link>
                                        </div>
                                        <div className="body-text">#70668</div>
                                        <div className="body-text">INR450</div>
                                        <div className="body-text">4</div>
                                        <div className="body-text">Alpha Shop</div>
                                        <div className="body-text">Sam</div>
                                        <div>
                                            <div className="block-not-available">Panding</div>
                                        </div>
                                    </div>
                                </li>
                                <li className="divider"></li>
                                <li className="product-item gap14">
                                    <div className="image no-bg">
                                        <img src={`${frontEndBaseUrl}adminAssets/images/products/30.png`} alt="products_img" />
                                    </div>
                                    <div className="flex items-center justify-between flex-grow gap20">
                                        <div className="name">
                                            <Link to="#" className="body-text">Weruva Pumpkin Patch Up! Dog & Cat Food...</Link>
                                        </div>
                                        <div className="body-text">#70668</div>
                                        <div className="body-text">INR450</div>
                                        <div className="body-text">4</div>
                                        <div className="body-text">Alpha Shop</div>
                                        <div className="body-text">Sam</div>
                                        <div>
                                            <div className="block-not-available">Panding</div>
                                        </div>
                                    </div>
                                </li>
                            </ul>
                        </div>
                        <div className="divider"></div>
                        <div className="flex items-center justify-between flex-wrap gap10">
                            <div className="text-tiny">Showing 5 entries</div>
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
                    </div>
                </div>
            </div>
        </>
    )
}

export default ProductOverview