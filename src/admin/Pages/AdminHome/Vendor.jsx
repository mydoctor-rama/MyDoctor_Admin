import React from 'react';
import { Link } from 'react-router-dom';


function Vendor() {

  return (
    <>
      <div className="main-content-wrap">
        <div className="tf-section-7 mb-30">
          {/* new vendor */}
          <div className="wg-box">
            <div className="flex items-center justify-between">
              <h5>New Vendor</h5>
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
            <div className="wg-table table-customers">
              <ul className="table-title flex gap10 mb-14">
                <li>
                  <div className="body-title">Store</div>
                </li>
                <li>
                  <div className="body-title">Category</div>
                </li>
                <li>
                  <div className="body-title">Status</div>
                </li>
                <li>
                  <div className="body-title">Country</div>
                </li>
                <li>
                  <div className="body-title"></div>
                </li>
              </ul>
              <div className="divider mb-22"></div>
              <ul className="flex flex-column gap34">
                <li className="item flex gap10 items-center ">
                  <div className="body-text">A</div>
                  <div className="body-text">Industrial</div>
                  <div className="body-text">Pending</div>
                  <div className="body-text">India</div>
                  <div className="body-text"></div>
                </li>
                <li className="item flex gap10 items-center ">
                  <div className="body-text">B</div>
                  <div className="body-text">Video Games</div>
                  <div className="body-text">Pending</div>
                  <div className="body-text">Russia</div>
                  <div className="body-text"></div>
                </li>
                <li className="item flex gap10 items-center ">
                  <div className="body-text">C</div>
                  <div className="body-text">Books</div>
                  <div className="body-text">Approved</div>
                  <div className="body-text">China</div>
                  <div className="body-text"></div>
                </li>
                <li className="item flex gap10 items-center ">
                  <div className="body-text">D</div>
                  <div className="body-text">Men's Fashion</div>
                  <div className="body-text">Pending</div>
                  <div className="body-text">UK</div>
                  <div className="body-text"></div>
                </li>
                <li className="item flex gap10 items-center ">
                  <div className="body-text">E</div>
                  <div className="body-text">Home, Kitchen, Pets</div>
                  <div className="body-text">Pending</div>
                  <div className="body-text">USA</div>
                  <div className="body-text"></div>
                </li>
              </ul>
            </div>
          </div>
          {/* /new vendor */}
          {/* top-States */}
          <div className="wg-box">
            <div className="flex items-center justify-between">
              <h5>Number of Vendor</h5>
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
            <div className="col-xl-6 mb-20">
              <div>
                <div className="wrap-chart">
                  <div id="line-chart-14"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Vendor