import React from 'react';
import { Link } from 'react-router-dom';

function AdminIndex() {
  return (
    <>
      {/* #wrapper */}
      <div classNameName="body">
        <div id="wrapper">
          {/*  #page  */}
          <div id="page" className="">
            {/* layout-wrap */}
            <div className="layout-wrap">
              {/* preload */}
              <div id="preload" className="preload-container">
                <div className="preloading">
                  <span></span>
                </div>
              </div>
              {/* /preload */}
              {/* section-menu-left */}
              <div className="section-menu-left">
                <div className="box-logo">
                  <Link to="/admin/home" id="site-logo-inner">
                    <img className="" id="logo_header" alt="logo" src="http://localhost:3000/assets/images/logo.png" data-light="images/logo/logo.png" data-dark="images/logo/logo-dark.png" />
                  </Link>
                  <div className="button-show-hide">
                    <i className="icon-menu-left"></i>
                  </div>
                </div>
                <div className="center">
                  <div className="center-item">
                    <div className="center-heading">Main Home</div>
                    <ul className="menu-list">
                      <li className="menu-item active">
                        <Link to="/admin/home" className="menu-item-button">
                          <div className="icon"><i className="icon-menu"></i></div>
                          <div className="text">Dashboard</div>
                        </Link>
                      </li>
                    </ul>
                  </div>
                  <div className="center-item">
                    <div className="center-heading">All page</div>
                    <ul className="menu-list">

                      <li className="menu-item has-children">
                        <Link to="javascript:void(0);" className="menu-item-button">
                          <div className="icon"><i className="icon-layers"></i></div>
                          <div className="text">Category</div>
                        </Link>
                        <ul className="sub-menu">
                          <li className="sub-menu-item">
                            <Link to="category-list.html" className="">
                              <div className="text">Category list</div>
                            </Link>
                          </li>
                          <li className="sub-menu-item">
                            <Link to="new-category.html" className="">
                              <div className="text">Add category</div>
                            </Link>
                          </li>
                        </ul>
                      </li>
                      <li className="menu-item has-children">
                        <Link to="javascript:void(0);" className="menu-item-button">
                          <div className="icon"><i className="icon-file"></i></div>
                          <div className="text">Sub Category</div>
                        </Link>
                        <ul className="sub-menu">
                          <li className="sub-menu-item">
                            <Link to="sub-category-list.html" className="">
                              <div className="text">Sub Category List</div>
                            </Link>
                          </li>
                          <li className="sub-menu-item">
                            <Link to="sub-category.html" className="">
                              <div className="text">Add Sub Category</div>
                            </Link>
                          </li>
                        </ul>
                      </li>
                      <li className="menu-item has-children">
                        <Link to="javascript:void(0);" className="menu-item-button">
                          <div className="icon"><i className="icon-shopping-cart"></i></div>
                          <div className="text">Store</div>
                        </Link>
                        <ul className="sub-menu">
                          <li className="sub-menu-item">
                            <Link to="#" className="">
                              <div className="text">Store List</div>
                            </Link>
                          </li>
                          <li className="sub-menu-item">
                            <Link to="add-product.html" className="">
                              <div className="text">Add Store</div>
                            </Link>
                          </li>
                        </ul>
                      </li>
                      <li className="menu-item ">
                        <Link to="javascript:void(0);" className="menu-item-button">
                          <div className="icon"><i className="icon-file"></i></div>
                          <div className="text">Promotion</div>
                        </Link>
                      </li>
                      <li className="menu-item">
                        <Link to="javascript:void(0);" className="menu-item-button">
                          <div className="icon"><i className="icon-alert-octagon"></i></div>
                          <div className="text">Notifications</div>
                        </Link>
                      </li>
                    </ul>
                  </div>
                  <div className="center-item">
                    <div className="center-heading">Support</div>
                    <ul className="menu-list">
                      <li className="menu-item">
                        <Link to="#" className="">
                          <div className="icon"><i className="icon-help-circle"></i></div>
                          <div className="text">Help center</div>
                        </Link>
                      </li>
                      <li className="menu-item">
                        <Link to="#" className="">
                          <div className="icon">
                            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <path d="M15.7727 4.27031C15.025 3.51514 14.1357 2.91486 13.1558 2.50383C12.1758 2.09281 11.1244 1.87912 10.0617 1.875H10C7.84512 1.875 5.77849 2.73102 4.25476 4.25476C2.73102 5.77849 1.875 7.84512 1.875 10V14.375C1.875 14.8723 2.07254 15.3492 2.42417 15.7008C2.77581 16.0525 3.25272 16.25 3.75 16.25H5C5.49728 16.25 5.9742 16.0525 6.32583 15.7008C6.67746 15.3492 6.875 14.8723 6.875 14.375V11.25C6.875 10.7527 6.67746 10.2758 6.32583 9.92417C5.9742 9.57254 5.49728 9.375 5 9.375H3.15313C3.27366 8.07182 3.76315 6.83 4.56424 5.79508C5.36532 4.76016 6.44481 3.97502 7.67617 3.53169C8.90753 3.08836 10.2398 3.0052 11.5167 3.29196C12.7936 3.57872 13.9624 4.22352 14.8859 5.15078C16.0148 6.28539 16.7091 7.78052 16.8477 9.375H15C14.5027 9.375 14.0258 9.57254 13.6742 9.92417C13.3225 10.2758 13.125 10.7527 13.125 11.25V14.375C13.125 14.8723 13.3225 15.3492 13.6742 15.7008C14.0258 16.0525 14.5027 16.25 15 16.25H16.875C16.875 16.7473 16.6775 17.2242 16.3258 17.5758C15.9742 17.9275 15.4973 18.125 15 18.125H10.625C10.4592 18.125 10.3003 18.1908 10.1831 18.3081C10.0658 18.4253 10 18.5842 10 18.75C10 18.9158 10.0658 19.0747 10.1831 19.1919C10.3003 19.3092 10.4592 19.375 10.625 19.375H15C15.8288 19.375 16.6237 19.0458 17.2097 18.4597C17.7958 17.8737 18.125 17.0788 18.125 16.25V10C18.1291 8.93717 17.9234 7.88398 17.5197 6.90077C17.1161 5.91757 16.5224 5.02368 15.7727 4.27031ZM5 10.625C5.16576 10.625 5.32473 10.6908 5.44194 10.8081C5.55915 10.9253 5.625 11.0842 5.625 11.25V14.375C5.625 14.5408 5.55915 14.6997 5.44194 14.8169C5.32473 14.9342 5.16576 15 5 15H3.75C3.58424 15 3.42527 14.9342 3.30806 14.8169C3.19085 14.6997 3.125 14.5408 3.125 14.375V10.625H5ZM15 15C14.8342 15 14.6753 14.9342 14.5581 14.8169C14.4408 14.6997 14.375 14.5408 14.375 14.375V11.25C14.375 11.0842 14.4408 10.9253 14.5581 10.8081C14.6753 10.6908 14.8342 10.625 15 10.625H16.875V15H15Z" fill="#111111" />
                            </svg>
                          </div>
                          <div className="text">FAQs</div>
                        </Link>
                      </li>
                      <li className="menu-item">
                        <Link to="#" className="">
                          <div className="icon">
                            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <g clip-path="url(#clip0_604_18468)">
                                <path d="M4.71875 7V1H15.5561L18.9991 4.44801V19H4.71875C4.71875 19 4.71875 16.2 4.71875 13.5" stroke="#111111" stroke-width="1.2" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" />
                                <path d="M19.0015 4.44801H15.5586V1L19.0015 4.44801Z" stroke="#111111" stroke-width="1.2" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" />
                                <path d="M7.53469 14.5507C9.89243 14.5507 11.8037 12.6366 11.8037 10.2754C11.8037 7.91415 9.89243 6 7.53469 6C5.17695 6 3.26562 7.91415 3.26562 10.2754C3.26562 12.6366 5.17695 14.5507 7.53469 14.5507Z" stroke="#111111" stroke-width="1.2" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" />
                                <path d="M5.41029 13.9852L2.90967 16.4895C2.47263 16.9272 1.76451 16.9272 1.3275 16.4895C0.890833 16.0522 0.890833 15.3427 1.3275 14.9054L3.82812 12.4011M6.14799 10.2051L7.11794 11.175L8.91794 9.375" stroke="#111111" stroke-width="1.2" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" />
                              </g>
                              <defs>
                                <clipPath id="clip0_604_18468">
                                  <rect width="20" height="20" fill="white" />
                                </clipPath>
                              </defs>
                            </svg>
                          </div>
                          <div className="text">Privacy policy</div>
                        </Link>
                      </li>
                    </ul>
                  </div>
                  <div className="center-item">
                    <div className="center-heading">Connect us</div>
                    <ul className="wg-social">
                      <li>
                        <Link to="#"><i className="icon-facebook"></i></Link>
                      </li>
                      <li className="active">
                        <Link to="#"><i className="icon-twitter"></i></Link>
                      </li>
                      <li>
                        <Link to="#"><i className="icon-linkedin"></i></Link>
                      </li>
                      <li>
                        <Link to="#"><i className="icon-instagram"></i></Link>
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="bot text-center">
                  <div className="wrap">
                    <div className="mb-20">
                      <img src="http://localhost:3000/assets/images/menu-left/img-bot.png" alt="img-bot" />
                    </div>
                    <div className="mb-20">
                      <h6>Hi, how can we help?</h6>
                      <div className="text">Contact us if you have any assistance, we will contact you as soon as possible</div>
                    </div>
                    <Link to="#" className="tf-button w-full">Contact</Link>
                  </div>
                </div>
              </div>
              {/* /section-menu-left */}

              {/* section-content-right */}
              <div className="section-content-right">
                {/* header-dashboard */}
                <div className="header-dashboard">
                  <div className="wrap">
                    <div className="header-left">
                      <Link to="/admin/home">
                        <img className="" id="logo_header_mobile" alt="logo_header" src="http://localhost:3000/assets/images/logo/logo.png" data-light="images/logo/logo.png" data-dark="images/logo/logo-dark.png" data-width="154px" data-height="52px" data-retina="images/logo/logo@2x.png" />
                      </Link>
                      <div className="button-show-hide">
                        <i className="icon-menu-left"></i>
                      </div>
                      <form className="form-search flex-grow">
                        <fieldset className="name">
                          <input type="text" placeholder="Search here..." className="show-search" name="name" tabindex="2" value="" aria-required="true" required="" />
                        </fieldset>
                        <div className="button-submit">
                          <button className="" type="submit"><i className="icon-search"></i></button>
                        </div>
                        <div className="box-content-search" id="box-content-search">
                          <ul className="mb-24">
                            <li className="mb-14">
                              <div className="body-title">Top selling product</div>
                            </li>
                            <li className="mb-14">
                              <div className="divider"></div>
                            </li>
                            <li>
                              <ul>
                                <li className="product-item gap14 mb-10">
                                  <div className="image no-bg">
                                    <img src="http://localhost:3000/assets/images/products/17.png" alt="products_img" />
                                  </div>
                                  <div className="flex items-center justify-between gap20 flex-grow">
                                    <div className="name">
                                      <Link to="#" className="body-text">Dog Food Rachael Ray Nutrish®</Link>
                                    </div>
                                  </div>
                                </li>
                                <li className="mb-10">
                                  <div className="divider"></div>
                                </li>
                                <li className="product-item gap14 mb-10">
                                  <div className="image no-bg">
                                    <img src="http://localhost:3000/assets/images/products/18.png" alt="products_img" />
                                  </div>
                                  <div className="flex items-center justify-between gap20 flex-grow">
                                    <div className="name">
                                      <Link to="#" className="body-text">Natural Dog Food Healthy Dog Food</Link>
                                    </div>
                                  </div>
                                </li>
                                <li className="mb-10">
                                  <div className="divider"></div>
                                </li>
                                <li className="product-item gap14">
                                  <div className="image no-bg">
                                    <img src="http://localhost:3000/assets/images/products/19.png" alt="products_img" />
                                  </div>
                                  <div className="flex items-center justify-between gap20 flex-grow">
                                    <div className="name">
                                      <Link to="#" className="body-text">Freshpet Healthy Dog Food and Cat</Link>
                                    </div>
                                  </div>
                                </li>
                              </ul>
                            </li>
                          </ul>
                          <ul className="">
                            <li className="mb-14">
                              <div className="body-title">Order product</div>
                            </li>
                            <li className="mb-14">
                              <div className="divider"></div>
                            </li>
                            <li>
                              <ul>
                                <li className="product-item gap14 mb-10">
                                  <div className="image no-bg">
                                    <img src="http://localhost:3000/assets/images/products/20.png" alt="products_img" />
                                  </div>
                                  <div className="flex items-center justify-between gap20 flex-grow">
                                    <div className="name">
                                      <Link to="#" className="body-text">Sojos Crunchy Natural Grain Free...</Link>
                                    </div>
                                  </div>
                                </li>
                                <li className="mb-10">
                                  <div className="divider"></div>
                                </li>
                                <li className="product-item gap14 mb-10">
                                  <div className="image no-bg">
                                    <img src="http://localhost:3000/assets/images/products/21.png" alt="products_img" />
                                  </div>
                                  <div className="flex items-center justify-between gap20 flex-grow">
                                    <div className="name">
                                      <Link to="#" className="body-text">Kristin Watson</Link>
                                    </div>
                                  </div>
                                </li>
                                <li className="mb-10">
                                  <div className="divider"></div>
                                </li>
                                <li className="product-item gap14 mb-10">
                                  <div className="image no-bg">
                                    <img src="http://localhost:3000/assets/images/products/22.png" alt="products_img" />
                                  </div>
                                  <div className="flex items-center justify-between gap20 flex-grow">
                                    <div className="name">
                                      <Link to="#" className="body-text">Mega Pumpkin Bone</Link>
                                    </div>
                                  </div>
                                </li>
                                <li className="mb-10">
                                  <div className="divider"></div>
                                </li>
                                <li className="product-item gap14">
                                  <div className="image no-bg">
                                    <img src="http://localhost:3000/assets/images/products/23.png" alt="products_img" />
                                  </div>
                                  <div className="flex items-center justify-between gap20 flex-grow">
                                    <div className="name">
                                      <Link to="#" className="body-text">Mega Pumpkin Bone</Link>
                                    </div>
                                  </div>
                                </li>
                              </ul>
                            </li>
                          </ul>
                        </div>
                      </form>
                    </div>
                    <div className="header-grid">
                      <div className="header-item country">
                        <select className="image-select no-text">
                          <option data-thumbnail="http://localhost:3000/assets/images/country/3.png">IND</option>
                          <option data-thumbnail="http://localhost:3000/assets/images/country/1.png">ENG</option>
                        </select>
                      </div>
                      <div className="header-item button-dark-light">
                        <i className="icon-moon"></i>
                      </div>
                      <div className="popup-wrap noti type-header">
                        <div className="dropdown">
                          <button className="btn btn-secondary dropdown-toggle" type="button" id="dropdownMenuButton1" data-bs-toggle="dropdown" aria-expanded="false">
                            <span className="header-item">
                              <span className="text-tiny">1</span>
                              <i className="icon-bell"></i>
                            </span>
                          </button>
                          <ul className="dropdown-menu dropdown-menu-end has-content" aria-labelledby="dropdownMenuButton1" >
                            <li>
                              <h6>Message</h6>
                            </li>
                            <li>
                              <div className="noti-item w-full wg-user active">
                                <div className="image">
                                  <img src="http://localhost:3000/assets/images/avatar/user-11.png" alt="avatar_img" />
                                </div>
                                <div className="flex-grow">
                                  <div className="flex items-center justify-between">
                                    <Link to="#" className="body-title">Cameron Williamson</Link>
                                    <div className="time">10:13 PM</div>
                                  </div>
                                  <div className="text-tiny">Hello?</div>
                                </div>
                              </div>
                            </li>
                            <li>
                              <div className="noti-item w-full wg-user active">
                                <div className="image">
                                  <img src="http://localhost:3000/assets/images/avatar/user-12.png" alt="avatar_img" />
                                </div>
                                <div className="flex-grow">
                                  <div className="flex items-center justify-between">
                                    <Link to="#" className="body-title">Ralph Edwards</Link>
                                    <div className="time">10:13 PM</div>
                                  </div>
                                  <div className="text-tiny">Are you there?  interested i this...</div>
                                </div>
                              </div>
                            </li>
                            <li>
                              <div className="noti-item w-full wg-user active">
                                <div className="image">
                                  <img src="http://localhost:3000/assets/images/avatar/user-13.png" alt="avatar_img" />
                                </div>
                                <div className="flex-grow">
                                  <div className="flex items-center justify-between">
                                    <Link to="#" className="body-title">Eleanor Pena</Link>
                                    <div className="time">10:13 PM</div>
                                  </div>
                                  <div className="text-tiny">Interested in this loads?</div>
                                </div>
                              </div>
                            </li>
                            <li>
                              <div className="noti-item w-full wg-user active">
                                <div className="image">
                                  <img src="http://localhost:3000/assets/images/avatar/user-11.png" alt="avatar_img" />
                                </div>
                                <div className="flex-grow">
                                  <div className="flex items-center justify-between">
                                    <Link to="#" className="body-title">Jane Cooper</Link>
                                    <div className="time">10:13 PM</div>
                                  </div>
                                  <div className="text-tiny">Okay...Do we have a deal?</div>
                                </div>
                              </div>
                            </li>
                            <li><Link to="#" className="tf-button w-full">View all</Link></li>
                          </ul>
                        </div>
                      </div>

                      <div className="header-item button-zoom-maximize">
                        <div className="">
                          <i className="icon-maximize"></i>
                        </div>
                      </div>
                      <div className="popup-wrap user type-header">
                        <div className="dropdown">
                          <button className="btn btn-secondary dropdown-toggle" type="button" id="dropdownMenuButton3" data-bs-toggle="dropdown" aria-expanded="false">
                            <span className="header-user wg-user">
                              <span className="image">
                                <img src="http://localhost:3000/assets/images/avatar/user-1.png" alt="avatar_img" />
                              </span>
                              <span className="flex flex-column">
                                <span className="body-title mb-2">Quantum Brize</span>
                                <span className="text-tiny">Admin</span>
                              </span>
                            </span>
                          </button>
                          <ul className="dropdown-menu dropdown-menu-end has-content" aria-labelledby="dropdownMenuButton3" >
                            <li>
                              <Link to="#" className="user-item">
                                <div className="icon">
                                  <i className="icon-user"></i>
                                </div>
                                <div className="body-title-2">Account</div>
                              </Link>
                            </li>
                            <li>
                              <Link to="setting.html" className="user-item">
                                <div className="icon">
                                  <i className="icon-settings"></i>
                                </div>
                                <div className="body-title-2">Setting</div>
                              </Link>
                            </li>
                            <li>
                              <Link to="#" className="user-item">
                                <div className="icon">
                                  <i className="icon-headphones"></i>
                                </div>
                                <div className="body-title-2">Support</div>
                              </Link>
                            </li>
                            <li>
                              <Link to="login.html" className="user-item">
                                <div className="icon">
                                  <i className="icon-log-out"></i>
                                </div>
                                <div className="body-title-2">Log out</div>
                              </Link>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                {/* /header-dashboard */}
                {/* main-content */}
                <div className="main-content">
                  {/* main-content-wrap */}
                  <div className="main-content-inner">
                    {/* main-content-wrap */}
                    <div className="main-content-wrap">
                      <div className="tf-section-4 mb-30">
                        {/* chart-default */}
                        <div className="wg-chart-default">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap14">
                              <div className="image">
                                <svg xmlns="http://www.w3.org/2000/svg" width="48" height="52" viewBox="0 0 48 52" fill="none">
                                  <path opacity="0.08" d="M19.1086 2.12943C22.2027 0.343099 26.0146 0.343099 29.1086 2.12943L42.4913 9.85592C45.5853 11.6423 47.4913 14.9435 47.4913 18.5162V33.9692C47.4913 37.5418 45.5853 40.8431 42.4913 42.6294L29.1086 50.3559C26.0146 52.1423 22.2027 52.1423 19.1086 50.3559L5.72596 42.6294C2.63194 40.8431 0.725956 37.5418 0.725956 33.9692V18.5162C0.725956 14.9435 2.63195 11.6423 5.72596 9.85592L19.1086 2.12943Z" fill="url(#paint0_linear_53_110)" />
                                  <defs>
                                    <linearGradient id="paint0_linear_53_110" x1="-43.532" y1="-34.3465" x2="37.6769" y2="43.9447" gradientUnits="userSpaceOnUse">
                                      <stop stop-color="#92BCFF" />
                                      <stop offset="1" stop-color="#2377FC" />
                                    </linearGradient>
                                  </defs>
                                </svg>
                                <i className="icon-shopping-bag"></i>
                              </div>
                              <div>
                                <div className="body-text mb-2">24 Hours User</div>
                                <h4>34,945</h4>
                              </div>
                            </div>

                          </div>
                          <div className="wrap-chart">
                            <div id="line-chart-1"></div>
                          </div>
                        </div>
                        {/* /chart-default */}
                        {/* chart-default */}
                        <div className="wg-chart-default">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap14">
                              <div className="image">
                                <svg xmlns="http://www.w3.org/2000/svg" width="48" height="52" viewBox="0 0 48 52" fill="none">
                                  <path opacity="0.08" d="M19.1086 2.12943C22.2027 0.343099 26.0146 0.343099 29.1086 2.12943L42.4913 9.85592C45.5853 11.6423 47.4913 14.9435 47.4913 18.5162V33.9692C47.4913 37.5418 45.5853 40.8431 42.4913 42.6294L29.1086 50.3559C26.0146 52.1423 22.2027 52.1423 19.1086 50.3559L5.72596 42.6294C2.63194 40.8431 0.725956 37.5418 0.725956 33.9692V18.5162C0.725956 14.9435 2.63195 11.6423 5.72596 9.85592L19.1086 2.12943Z" fill="url(#paint0_linear_53_110)" />
                                  <defs>
                                    <linearGradient id="paint0_linear_53_110" x1="-43.532" y1="-34.3465" x2="37.6769" y2="43.9447" gradientUnits="userSpaceOnUse">
                                      <stop stop-color="#92BCFF" />
                                      <stop offset="1" stop-color="#2377FC" />
                                    </linearGradient>
                                  </defs>
                                </svg>
                                <i className="icon-dollar-sign"></i>
                              </div>
                              <div>
                                <div className="body-text mb-2">All Time users</div>
                                <h4>137,802</h4>
                              </div>
                            </div>

                          </div>
                          <div className="wrap-chart">
                            <div id="line-chart-2"></div>
                          </div>
                        </div>
                        {/* /chart-default */}
                        {/* chart-default */}
                        <div className="wg-chart-default">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap14">
                              <div className="image">
                                <svg xmlns="http://www.w3.org/2000/svg" width="48" height="52" viewBox="0 0 48 52" fill="none">
                                  <path opacity="0.08" d="M19.1086 2.12943C22.2027 0.343099 26.0146 0.343099 29.1086 2.12943L42.4913 9.85592C45.5853 11.6423 47.4913 14.9435 47.4913 18.5162V33.9692C47.4913 37.5418 45.5853 40.8431 42.4913 42.6294L29.1086 50.3559C26.0146 52.1423 22.2027 52.1423 19.1086 50.3559L5.72596 42.6294C2.63194 40.8431 0.725956 37.5418 0.725956 33.9692V18.5162C0.725956 14.9435 2.63195 11.6423 5.72596 9.85592L19.1086 2.12943Z" fill="url(#paint0_linear_53_110)" />
                                  <defs>
                                    <linearGradient id="paint0_linear_53_110" x1="-43.532" y1="-34.3465" x2="37.6769" y2="43.9447" gradientUnits="userSpaceOnUse">
                                      <stop stop-color="#92BCFF" />
                                      <stop offset="1" stop-color="#2377FC" />
                                    </linearGradient>
                                  </defs>
                                </svg>
                                <i className="icon-file"></i>
                              </div>
                              <div>
                                <div className="body-text mb-2">Total Orders</div>
                                <h4>44,945</h4>
                              </div>
                            </div>
                          </div>
                          <div className="wrap-chart">
                            <div id="line-chart-3"></div>
                          </div>
                        </div>
                        {/* /chart-default */}
                        {/* chart-default */}
                        <div className="wg-chart-default">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap14">
                              <div className="image">
                                <svg xmlns="http://www.w3.org/2000/svg" width="48" height="52" viewBox="0 0 48 52" fill="none">
                                  <path opacity="0.08" d="M19.1086 2.12943C22.2027 0.343099 26.0146 0.343099 29.1086 2.12943L42.4913 9.85592C45.5853 11.6423 47.4913 14.9435 47.4913 18.5162V33.9692C47.4913 37.5418 45.5853 40.8431 42.4913 42.6294L29.1086 50.3559C26.0146 52.1423 22.2027 52.1423 19.1086 50.3559L5.72596 42.6294C2.63194 40.8431 0.725956 37.5418 0.725956 33.9692V18.5162C0.725956 14.9435 2.63195 11.6423 5.72596 9.85592L19.1086 2.12943Z" fill="url(#paint0_linear_53_110)" />
                                  <defs>
                                    <linearGradient id="paint0_linear_53_110" x1="-43.532" y1="-34.3465" x2="37.6769" y2="43.9447" gradientUnits="userSpaceOnUse">
                                      <stop stop-color="#92BCFF" />
                                      <stop offset="1" stop-color="#2377FC" />
                                    </linearGradient>
                                  </defs>
                                </svg>
                                <i className="icon-users"></i>
                              </div>
                              <div>
                                <div className="body-text mb-2">Banner Counts</div>
                                <h4>74,945</h4>
                              </div>
                            </div>
                          </div>
                          <div className="wrap-chart">
                            <div id="line-chart-4"></div>
                          </div>
                        </div>
                        {/* /chart-default */}
                      </div>
                      <div className="tf-section">
                        {/* product-overview */}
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
                                  <img src="http://localhost:3000/assets/images/products/26.png" alt="" />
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
                                  <img src="http://localhost:3000/assets/images/products/27.png" alt="products_img" />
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
                                  <img src="http://localhost:3000/assets/images/products/28.png" alt="products_img" />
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
                                  <img src="http://localhost:3000/assets/images/products/29.png" alt="products_img" />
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
                                  <img src="http://localhost:3000/assets/images/products/30.png" alt="products_img" />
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
                        {/* /product-overview */}
                      </div>
                      <br />
                      <br />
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
                      {/* /top-countries */}
                    </div>
                    <div className="tf-section-6 mb-30">
                      {/* Customer Growth */}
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
                            <div className="line line-1" style={{"width": "161px"}}></div>
                            <div className="line line-2" style={{"width": "240px"}}></div>
                          </div>
                        </div>
                        <div className="customer-price-item">
                          <div className="flex items-center gap20 mb-10">
                            <div className="body-text">Oregon</div>
                            <div className="body-text">INR290 – INR590</div>
                          </div>
                          <div className="flex items-center gap10 flex-wrap">
                            <div className="line line-1" style={{"width": "360px"}}></div>
                            <div className="line line-2" style={{"width": "135px"}}></div>
                          </div>
                        </div>
                        <div className="customer-price-item">
                          <div className="flex items-center gap20 mb-10">
                            <div className="body-text">Idaho</div>
                            <div className="body-text">INR476 – INR578</div>
                          </div>
                          <div className="flex items-center gap10 flex-wrap">
                            <div className="line line-1" style={{"width": "251px"}}></div>
                            <div className="line line-2" style={{"width": "194px"}}></div>
                          </div>
                        </div>
                        <div className="customer-price-item">
                          <div className="flex items-center gap20 mb-10">
                            <div className="body-text">California</div>
                            <div className="body-text">INR526 – INR735</div>
                          </div>
                          <div className="flex items-center gap10 flex-wrap">
                            <div className="line line-1" style={{"width": "314px"}}></div>
                            <div className="line line-2" style={{"width": "135px"}}></div>
                          </div>
                        </div>
                        <div className="customer-price-item">
                          <div className="flex items-center gap20 mb-10">
                            <div className="body-text">Nevada</div>
                            <div className="body-text">INR137 – INR488</div>
                          </div>
                          <div className="flex items-center gap10 flex-wrap">
                            <div className="line line-1" style={{"width": "228px"}}></div>
                            <div className="line line-2" style={{"width": "177px"}}></div>
                          </div>
                        </div>
                      </div>
                      {/* /Customer Growth */}
                      {/* Revenue */}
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
                      {/* /Revenue */}
                    </div>

                  </div>
                  {/* /main-content-wrap */}
                </div>
                {/* /main-content-wrap */}
                {/* bottom-page */}
                <div className="bottom-page">
                  <div className="body-text">Copyright © 2024 Remos. Developed with</div>
                  <i className="icon-heart"></i>
                  <div className="body-text">by <Link to="">Quanutm Brize </Link> All rights reserved.</div>
                </div>
                {/* /bottom-page */}

              </div>
              {/* /main-content */}
            </div>
            {/* /section-content-right */}
          </div>
          {/* /layout-wrap */}
        </div>
        {/* /#page */}
      </div>
      {/* /#wrapper */ }

    </>
  )
}

export default AdminIndex