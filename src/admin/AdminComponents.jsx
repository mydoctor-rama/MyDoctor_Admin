import React from 'react'
import { Link } from 'react-router-dom';
import { config } from '../config';


function AdminComponents() {
  const { frontEndBaseUrl } = config;

  return (
    <>
      <div className="body">

        {/* #wrapper */}
        <div id="wrapper">
          {/* #page */}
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
                    <img className="" id="logo_header" alt="logo_header" src={`${frontEndBaseUrl}adminAssets/images/logo.png`} data-light={`${frontEndBaseUrl}adminAssets/images/logo/logo.png`} data-dark={`${frontEndBaseUrl}adminAssets/images/logo/logo-dark.png`} />
                  </Link>
                  <div className="button-show-hide">
                    <i className="icon-menu-left"></i>
                  </div>
                </div>
                <div className="center">
                  <div className="center-item">
                    <div className="center-heading">Main Home</div>
                    <ul className="menu-list">
                      <li className="menu-item has-children active">
                        <Link to="javascript:void(0);" className="menu-item-button">
                          <div className="icon"><i className="icon-grid"></i></div>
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
                              <div className="text">New category</div>
                            </Link>
                          </li>
                        </ul>
                      </li>
                      <li className="menu-item has-children">
                        <Link to="javascript:void(0);" className="menu-item-button">
                          <div className="icon"><i className="icon-shopping-cart"></i></div>
                          <div className="text">Sub-Category</div>
                        </Link>
                        <ul className="sub-menu">
                          <li className="sub-menu-item">
                            <Link to="add-product.html" className="">
                              <div className="text">Add Sub-Category</div>
                            </Link>
                          </li>
                          <li className="sub-menu-item">
                            <Link to="#" className="">
                              <div className="text">Sub-Category List</div>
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
                            <Link to="add-product.html" className="">
                              <div className="text">Add Store</div>
                            </Link>
                          </li>
                          <li className="sub-menu-item">
                            <Link to="#" className="">
                              <div className="text">Store List</div>
                            </Link>
                          </li>
                        </ul>
                      </li>
                      <li className="menu-item has-children">
                        <Link to="javascript:void(0);" className="menu-item-button">
                          <div className="icon"><i className="icon-shopping-cart"></i></div>
                          <div className="text">Promotion</div>
                        </Link>
                      </li>
                      <li className="menu-item has-children">
                        <Link to="javascript:void(0);" className="menu-item-button">
                          <div className="icon"><i className="icon-shopping-cart"></i></div>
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
                      <img src={`${frontEndBaseUrl}adminAssets/images/menu-left/img-bot.png`} alt="img-bot" />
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
                        <img className="" id="logo_header_mobile" alt="logo_header_mobile" src={`${frontEndBaseUrl}adminAssets/images/logo/logo.png`} data-light={`${frontEndBaseUrl}adminAssets/images/logo/logo.png`} data-dark={`${frontEndBaseUrl}adminAssets/images/logo/logo-dark.png`} data-width="154px" data-height="52px" data-retina={`${frontEndBaseUrl}adminAssets/images/logo/logo@2x.png`} />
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
                                    <img src={`${frontEndBaseUrl}adminAssets/images/products/17.png`} alt="product_img" />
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
                                    <img src={`${frontEndBaseUrl}adminAssets/images/products/18.png`} alt="product_img" />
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
                                    <img src={`${frontEndBaseUrl}adminAssets/images/products/19.png`} alt="product_img" />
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
                                    <img src={`${frontEndBaseUrl}adminAssets/images/products/20.png`} alt="product_img" />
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
                                    <img src={`${frontEndBaseUrl}adminAssets/images/products/21.png`} alt="product_img" />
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
                                    <img src={`${frontEndBaseUrl}adminAssets/images/products/22.png`} alt="product_img" />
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
                                    <img src={`${frontEndBaseUrl}adminAssets/images/products/23.png`} alt="product_img" />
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
                          <option data-thumbnail={`${frontEndBaseUrl}adminAssets/images/country/3.png`}>IND</option>
                          <option data-thumbnail={`${frontEndBaseUrl}adminAssets/images/country/1.png`}>ENG</option>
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
                                  <img src={`${frontEndBaseUrl}adminAssets/images/avatar/user-11.png`} alt="avatar_img" />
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
                                  <img src={`${frontEndBaseUrl}adminAssets/images/avatar/user-12.png`} alt="avatar_img" />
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
                                  <img src={`${frontEndBaseUrl}adminAssets/images/avatar/user-13.png`} alt="avatar_img" />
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
                                  <img src={`${frontEndBaseUrl}adminAssets/images/avatar/user-11.png`} alt="avatar_img" />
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
                                <img src={`${frontEndBaseUrl}adminAssets/images/avatar/user-1.png`} alt="avatar_img" />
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

                      <div className="themesflat-container full">
                        <div className="row">
                          <div className="col-xl-4 mb-20">
                            <div className="wg-box h-full">
                              <h3>Alerts</h3>
                              <div className="block-warning">
                                <i className="icon-alert-octagon"></i>
                                <div className="body-title-2">Your license is invalid. Please activate your license!</div>
                              </div>
                              <div className="block-warning w-full">
                                <i className="icon-alert-octagon"></i>
                                <div className="body-title-2">Your license is invalid. Please activate your license!</div>
                              </div>
                              <div className="block-warning type-main">
                                <i className="icon-alert-octagon"></i>
                                <div className="body-title-2">Blacklist contact requests if it includes those keywords in the content field (separate by comma).</div>
                              </div>
                              <div className="block-warning type-main w-full">
                                <i className="icon-alert-octagon"></i>
                                <div className="body-title-2">Blacklist contact requests if it includes those keywords in the content field (separate by comma).</div>
                              </div>
                            </div>
                          </div>
                          <div className="col-xl-4 mb-20">
                            <div className="wg-box h-full">
                              <h3>Button</h3>
                              <div className="flex items-center gap10 flex-wrap">
                                <p>Use class .tf-button</p>
                                <button className="tf-button" style={{ "padding": "0 8px", "height":"35px", "fontSize":"12px"}}>Add product</button>
                              </div>
                              <div className="flex items-center gap10 flex-wrap">
                                <p>Use .style-1 in class .btn class to change style 1</p>
                                <button className="tf-button style-1" style={{ "padding": "0 8px", "height":"35px", "fontSize":"12px"}}>Add product</button>
                              </div>
                              <div className="flex items-center gap10 flex-wrap">
                                <p>Use .style-2 in class .btn class to change style 2</p>
                                <button className="tf-button style-2" style={{ "padding": "0 8px", "height":"35px", "fontSize":"12px"}}>Add product</button>
                              </div>
                              <div className="flex items-center gap10 flex-wrap">
                                <p>Button funtion</p>
                                <div className="tf-button-funtion">
                                  <i className="icon-upload-cloud"></i>
                                  <div className="body-title">Upload</div>
                                </div>
                              </div>
                              <div className="flex items-center gap10 flex-wrap">
                                <p>Radio buttons</p>
                                <div className="radio-buttons">
                                  <div className="item" >
                                    <input className="" type="radio" name="admin-language" id="admin-language1" checked="" />
                                    <label className="" for="admin-language1"><span className="body-title-2" style={{"fontSize":"10px"}}>Left to Right</span></label>
                                  </div>
                                  <div className="item">
                                    <input className="" type="radio" name="admin-language" id="admin-language2" />
                                    <label className="" for="admin-language2"><span className="body-title-2" style={{"fontSize":"10px"}}>Right to Left</span></label>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="col-xl-4 mb-20">
                            <div className="wg-box h-full">
                              <h3>Badges</h3>
                              <div className="flex items-center gap10 flex-wrap">
                                <p>Use class .block-not-available</p>
                                <div className="block-not-available">Not Available</div>
                              </div>
                              <div className="flex items-center gap10 flex-wrap">
                                <p>Use class .block-available</p>
                                <div className="block-available">Available</div>
                              </div>
                              <div className="flex items-center gap10 flex-wrap">
                                <p>Use class .block-published</p>
                                <div className="block-published">Published</div>
                              </div>
                              <div className="flex items-center gap10 flex-wrap">
                                <p>Use class .block-pending</p>
                                <div className="block-pending">Pending</div>
                              </div>
                            </div>
                          </div>

                          <div className="col-12 mb-20">
                            <div className="wg-box">
                              <h3>Chart</h3>
                              <div className="row">
                                <div className="col-xl-6 mb-20">
                                  <div>
                                    <h5 className="mb-16">Chart default</h5>
                                    <div className="wrap-chart">
                                      <div id="line-chart-1"></div>
                                    </div>
                                  </div>
                                </div>
                                <div className="col-xl-6 mb-20">
                                  <div>
                                    <h5 className="mb-16">Chart bar</h5>
                                    <div className="wrap-chart">
                                      <div id="line-chart-6"></div>
                                    </div>
                                  </div>
                                </div>
                                <div className="col-xl-6 mb-20">
                                  <div>
                                    <h5 className="mb-16">Chart area</h5>
                                    <div className="wrap-chart">
                                      <div id="line-chart-7"></div>
                                    </div>
                                  </div>
                                </div>
                                <div className="col-xl-6 mb-20">
                                  <div>
                                    <h5 className="mb-16">Chart bar two column</h5>
                                    <div className="wrap-chart">
                                      <div id="line-chart-14"></div>
                                    </div>
                                  </div>
                                </div>
                                <div className="col-xl-6 mb-20">
                                  <div>
                                    <h5 className="mb-16">Chart bar full column</h5>
                                    <div className="wrap-chart">
                                      <div id="line-chart-18"></div>
                                    </div>
                                  </div>
                                </div>
                                <div className="col-xl-6 mb-20">
                                  <div>
                                    <h5 className="mb-16">Chart line</h5>
                                    <div className="wrap-chart">
                                      <div id="line-chart-15"></div>
                                    </div>
                                  </div>
                                </div>
                                <div className="col-xl-4 mb-20">
                                  <div>
                                    <h5 className="mb-16">Chart half donut</h5>
                                    <div className="wrap-chart">
                                      <div id="line-chart-9"></div>
                                    </div>
                                  </div>
                                </div>
                                <div className="col-xl-4 mb-20">
                                  <div>
                                    <h5 className="mb-16">Chart donut</h5>
                                    <div className="flex justify-center">
                                      <div id="morris-donut-1"></div>
                                    </div>
                                  </div>
                                </div>
                                <div className="col-xl-4 mb-20">
                                  <div>
                                    <h5 className="mb-16">Chart map</h5>
                                    <div id="usa-vectormap"></div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="col-12 mb-20">
                            <div className="wg-box">
                              <h3>Dropdowns</h3>
                              <div className="row">
                                <div className="col-xl-4 mb-20">
                                  <div>
                                    <h6 className="mb-10">Select has image</h6>
                                    <div className="flex items-center gap10 flex-wrap">
                                      <p>Use &lt;select&gt; and class .image-select.no-text</p>
                                      <select className="image-select no-text">
                                        <option data-thumbnail={`${frontEndBaseUrl}adminAssets/images/country/1.png`}>ENG</option>
                                        <option data-thumbnail={`${frontEndBaseUrl}adminAssets/images/country/9.png`}>VIE</option>
                                      </select>
                                    </div>
                                  </div>
                                </div>
                                <div className="col-xl-4 mb-20">
                                  <div>
                                    <h6 className="mb-10">Dropdowns has content</h6>
                                    <div className="flex items-center gap10 flex-wrap">
                                      <p>Dropdown default</p>
                                      <div className="popup-wrap noti type-header">
                                        <div className="dropdown">
                                          <button className="btn btn-secondary dropdown-toggle" type="button" id="dropdownButton1" data-bs-toggle="dropdown" aria-expanded="false">
                                            <span className="item">
                                              <span className="text-tiny">1</span>
                                              <i className="icon-bell"></i>
                                            </span>
                                          </button>
                                          <ul className="dropdown-menu has-content" aria-labelledby="dropdownButton1" >
                                            <li>
                                              <h6>Message</h6>
                                            </li>
                                            <li>
                                              <div className="noti-item w-full wg-user active">
                                                <div className="image">
                                                  <img src={`${frontEndBaseUrl}adminAssets/images/avatar/user-11.png`} alt="avatar_img" />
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
                                                  <img src={`${frontEndBaseUrl}adminAssets/images/avatar/user-12.png`} alt="avatar_img" />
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
                                                  <img src={`${frontEndBaseUrl}adminAssets/images/avatar/user-13.png`} alt="avatar_img" />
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
                                                  <img src={`${frontEndBaseUrl}adminAssets/images/avatar/user-11.png`} alt="avatar_img" />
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
                                    </div>
                                    <div className="flex items-center gap10 flex-wrap">
                                      <p>Dropdown end : add class .dropdown-menu-end in ul.dropdown-menu</p>
                                      <div className="popup-wrap noti type-header">
                                        <div className="dropdown">
                                          <button className="btn btn-secondary dropdown-toggle" type="button" id="dropdownButton2" data-bs-toggle="dropdown" aria-expanded="false">
                                            <span className="item">
                                              <span className="text-tiny">1</span>
                                              <i className="icon-bell"></i>
                                            </span>
                                          </button>
                                          <ul className="dropdown-menu dropdown-menu-end has-content" aria-labelledby="dropdownButton2" >
                                            <li>
                                              <h6>Message</h6>
                                            </li>
                                            <li>
                                              <div className="noti-item w-full wg-user active">
                                                <div className="image">
                                                  <img src={`${frontEndBaseUrl}adminAssets/images/avatar/user-11.png`} alt="avatar_img" />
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
                                                  <img src={`${frontEndBaseUrl}adminAssets/images/avatar/user-12.png`} alt="avatar_img" />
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
                                                  <img src={`${frontEndBaseUrl}adminAssets/images/avatar/user-13.png`} alt="avatar_img" />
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
                                                  <img src={`${frontEndBaseUrl}adminAssets/images/avatar/user-11.png`} alt="avatar_img" />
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
                                    </div>
                                  </div>
                                </div>
                                <div className="col-xl-4 mb-20">
                                  <div>
                                    <h6 className="mb-10">More</h6>
                                    <div className="flex items-center gap10 flex-wrap">
                                      <p>Dropdown more</p>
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
                                  </div>
                                </div>
                                <div className="col-xl-4 mb-20">
                                  <div>
                                    <h6 className="mb-10">View all</h6>
                                    <div className="flex items-center gap10 flex-wrap">
                                      <p>Dropdown view all</p>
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
                                  </div>
                                </div>
                                <div className="col-xl-4 mb-20">
                                  <div>
                                    <h6 className="mb-10">Sort</h6>
                                    <div className="flex items-center gap10 flex-wrap">
                                      <p>Use &lt;select&gt; and class .style-default</p>
                                      <div className="select style-default">
                                        <select className="">
                                          <option>Sort</option>
                                          <option>Name</option>
                                          <option>Day</option>
                                        </select>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                                <div className="col-xl-4 mb-20">
                                  <div>
                                    <h6 className="mb-10">Box dropdown no select</h6>
                                    <div className="dropdown default style-box">
                                      <button className="btn btn-secondary dropdown-toggle" type="button" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                                        <span className="view-all">Week<i className="icon-chevron-down"></i></span>
                                      </button>
                                      <ul className="dropdown-menu">
                                        <li>
                                          <Link to="javascript:void(0);">Month</Link>
                                        </li>
                                        <li>
                                          <Link to="javascript:void(0);">Year</Link>
                                        </li>
                                      </ul>
                                    </div>
                                  </div>
                                </div>
                                <div className="col-xl-4 mb-20">
                                  <div>
                                    <h6 className="mb-10">Box dropdown select</h6>
                                    <div className="select">
                                      <select className="">
                                        <option>EU - 44</option>
                                        <option>EU - 40</option>
                                        <option>EU - 50</option>
                                      </select>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="col-12 mb-20">
                            <div className="wg-box">
                              <h3>Form</h3>
                              <div className="row">
                                <div className="col-xl-4 mb-20">
                                  <div>
                                    <h5 className="mb-16">Form search</h5>
                                    <form className="form-search">
                                      <fieldset className="name">
                                        <input type="text" placeholder="Search here..." className="" name="name" tabindex="2" value="" aria-required="true" required="" />
                                      </fieldset>
                                      <div className="button-submit">
                                        <button className="" type="submit"><i className="icon-search"></i></button>
                                      </div>
                                    </form>
                                  </div>
                                </div>
                                <div className="col-xl-4 mb-20">
                                  <div>
                                    <h5 className="mb-16">Form select date</h5>
                                    <form className="" >
                                      <div className="select">
                                        <input type="date" name="date" value="2023-11-20" />
                                      </div>
                                    </form>
                                  </div>
                                </div>
                                <div className="col-xl-4 mb-20">
                                  <div>
                                    <h5 className="mb-16">Form checkbox</h5>
                                    <form className="">
                                      <div className="wrap-checkbox">
                                        <ul className="table-title flex gap20 mb-14">
                                          <li className="countries-item">
                                            <div className="mb-10">
                                              <input className="total-checkbox" type="checkbox" />
                                            </div>
                                            <div className="body-text">Stt</div>
                                          </li>
                                          <li className="countries-item">
                                            <div className="mb-10">
                                              <input className="checkbox-item" type="checkbox" />
                                            </div>
                                            <div className="body-text">#01</div>
                                          </li>
                                          <li className="countries-item">
                                            <div className="mb-10">
                                              <input className="checkbox-item" type="checkbox" />
                                            </div>
                                            <div className="body-text">#02</div>
                                          </li>
                                          <li className="countries-item">
                                            <div className="mb-10">
                                              <input className="checkbox-item" type="checkbox" />
                                            </div>
                                            <div className="body-text">#03</div>
                                          </li>
                                          <li className="countries-item">
                                            <div className="mb-10">
                                              <input className="checkbox-item" type="checkbox" />
                                            </div>
                                            <div className="body-text">#04</div>
                                          </li>
                                          <li className="countries-item">
                                            <div className="mb-10">
                                              <input className="checkbox-item" type="checkbox" />
                                            </div>
                                            <div className="body-text">#05</div>
                                          </li>
                                        </ul>
                                      </div>
                                    </form>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="col-12 mb-20">
                            <div className="wg-box">
                              <h3>Form text</h3>
                              <div className="row">
                                <div className="col-12 mb-20">
                                  <div>
                                    <form className="">
                                      <fieldset className="name mb-24">
                                        <div className="body-title mb-10">Name <span className="tf-color-1">*</span></div>
                                        <input className="" type="text" placeholder="Name" name="text" tabindex="0" value="" aria-required="true" required="" />
                                      </fieldset>
                                      <fields className="email mb-24">
                                        <div className="body-title mb-10">Admin email</div>
                                        <input className="flex-grow" type="email" placeholder="Enter your email" name="email" tabindex="0" value="" aria-required="true" required="" />
                                      </fields>
                                      <fieldset className="description mb-24">
                                        <div className="body-title mb-10">Description <span className="tf-color-1">*</span></div>
                                        <textarea className="" name="description" placeholder="Description" tabindex="0" aria-required="true" required=""></textarea>
                                      </fieldset>
                                      <div className="bot">
                                        <button className="tf-button w208" type="submit">Save</button>
                                      </div>
                                    </form>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="col-12 mb-20">
                            <div className="wg-box">
                              <h3>Form text</h3>
                              <div className="row">
                                <div className="col-12 mb-20">
                                  <form className="form-style-1" >
                                    <fieldset className="name mb-24">
                                      <div className="body-title">Product name <span className="tf-color-1">*</span></div>
                                      <input className="flex-grow" type="text" placeholder="Category name" name="text" tabindex="0" value="" aria-required="true" required="" />
                                    </fieldset>
                                    <fieldset className="email mb-24">
                                      <div className="body-title mb-10">Admin email</div>
                                      <input className="flex-grow" type="email" placeholder="Enter your email" name="email" tabindex="0" value="" aria-required="true" required="" />
                                    </fieldset>
                                    <div className="bot">
                                      <div></div>
                                      <button className="tf-button w208" type="submit">Save</button>
                                    </div>
                                  </form>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="col-12 mb-20">
                            <div className="wg-box">
                              <h3>Add image</h3>
                              <div className="row">
                                <div className="col-12 mb-20">
                                  <div className="upload-image mb-16">
                                    <div className="item">
                                      <img src={`${frontEndBaseUrl}adminAssets/images/images-section/gallery-1.png`} alt="gallery_img" />
                                    </div>
                                    <div className="item">
                                      <img src={`${frontEndBaseUrl}adminAssets/images/images-section/gallery-2.png`} alt="gallery_img" />
                                    </div>
                                    <div className="item">
                                      <img src={`${frontEndBaseUrl}adminAssets/images/images-section/gallery-3.png`} alt="gallery_img" />
                                    </div>
                                    <div className="item">
                                      <img src={`${frontEndBaseUrl}adminAssets/images/images-section/gallery-4.png`} alt="gallery_img" />
                                    </div>
                                    <div className="item up-load">
                                      <label className="uploadfile" for="myFile">
                                        <span className="icon">
                                          <i className="icon-upload-cloud"></i>
                                        </span>
                                        <span className="text-tiny">Drop your images here or select <span className="tf-color">click to browse</span></span>
                                        <input type="file" id="myFile" name="filename" />
                                      </label>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="col-xl-4 mb-20">
                            <div className="wg-box h-full">
                              <h3>Offcanvas</h3>
                              <div className="setting cursor-pointer" data-bs-toggle="offcanvas" data-bs-target="#offcanvasRight1" aria-controls="offcanvasRight1">
                                <p>Offcanvas Right</p>
                              </div>
                              <div className="setting cursor-pointer" data-bs-toggle="offcanvas" data-bs-target="#offcanvasStart1" aria-controls="offcanvasStart1">
                                <p>Offcanvas Left</p>
                              </div>
                              <div className="setting cursor-pointer" data-bs-toggle="offcanvas" data-bs-target="#offcanvasTop1" aria-controls="offcanvasTop1">
                                <p>Offcanvas Top</p>
                              </div>
                              <div className="setting cursor-pointer" data-bs-toggle="offcanvas" data-bs-target="#offcanvasBottom1" aria-controls="offcanvasBottom1">
                                <p>Offcanvas Bottom</p>
                              </div>
                            </div>
                          </div>
                          <div className="col-xl-4 mb-20">
                            <div className="wg-box h-full">
                              <h3>Pagination</h3>
                              <div>
                                <p className="mb-10">Pagination start</p>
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
                              <div>
                                <p className="mb-10">Pagination center : add class .justify-content-center</p>
                                <ul className="wg-pagination justify-content-center">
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
                              <div>
                                <p className="mb-10">Pagination end : add class .justify-content-end</p>
                                <ul className="wg-pagination justify-content-end">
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
                          <div className="col-xl-4 mb-20">
                            <div className="wg-box h-full">
                              <h3>Progress</h3>
                              <div className="flex items-center justify-between gap10">
                                <div className="text-tiny">20%</div>
                                <div className="progress-level-bar w-full">
                                  <span data-progress="20" data-max="100" className=""></span>
                                </div>
                              </div>
                              <div className="flex items-center justify-between gap10">
                                <div className="text-tiny">40%</div>
                                <div className="progress-level-bar t1 w-full">
                                  <span data-progress="40" data-max="100" className=""></span>
                                </div>
                              </div>
                              <div className="flex items-center justify-between gap10">
                                <div className="text-tiny">50%</div>
                                <div className="progress-level-bar t2 w-full">
                                  <span data-progress="50" data-max="100" className=""></span>
                                </div>
                              </div>
                              <div className="flex items-center justify-between gap10">
                                <div className="text-tiny">60%</div>
                                <div className="progress-level-bar t3 w-full">
                                  <span data-progress="60" data-max="100" className=""></span>
                                </div>
                              </div>
                              <div className="flex items-center justify-between gap10">
                                <div className="text-tiny">80%</div>
                                <div className="progress-level-bar t4 w-full">
                                  <span data-progress="80" data-max="100" className=""></span>
                                </div>
                              </div>
                              <div className="flex items-center justify-between gap10">
                                <div className="text-tiny">100%</div>
                                <div className="progress-level-bar t5 w-full">
                                  <span data-progress="100" data-max="100" className=""></span>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="col-xl-4 mb-20">
                            <div className="wg-box h-full">
                              <h3>Tabs</h3>
                              <div>
                                <h5 className="mb-16">Tabs default</h5>
                                <div className="widget-tabs">
                                  <ul className="widget-menu-tab">
                                    <li className="item-title active">
                                      <span className="inner"><span className="h6">Tabs 1</span></span>
                                    </li>
                                    <li className="item-title">
                                      <span className="inner"><span className="h6">Tabs 2</span></span>
                                    </li>
                                  </ul>
                                  <div className="widget-content-tab">
                                    <div className="widget-content-inner active">
                                      <p>
                                        Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quo molestias saepe id dolores at sed, numquam vero, amet iure reiciendis exercitationem ut laudantium! Voluptas tempora architecto dicta ex a eum?
                                        Neque distinctio, deleniti enim, similique accusantium saepe asperiores sed aperiam tenetur itaque ullam quidem qui minus culpa minima, id pariatur unde. Eum, nobis? Animi consequatur et dolorum distinctio veniam assumenda.
                                      </p>
                                    </div>
                                    <div className="widget-content-inner">
                                      <p>
                                        Lorem ipsum dolor sit amet consectetur, adipisicing elit. Repellat fugit doloribus quibusdam a quae? Eveniet modi obcaecati, quis a debitis minima! Optio libero quam vitae expedita quisquam minus voluptatem debitis?
                                        Aspernatur minima reprehenderit culpa rerum, asperiores recusandae. Sunt molestias fugiat impedit, porro itaque iusto dolor consectetur excepturi, tenetur quae sed architecto ab explicabo voluptate at modi! Expedita quisquam accusantium quas.
                                        Aliquam placeat beatae iste eos optio enim in, aperiam ipsa qui similique sapiente, quos exercitationem tempore, obcaecati libero quas aut repellendus rerum ab vitae dicta dolor a dignissimos modi. Maxime.
                                        Pariatur harum mollitia numquam impedit vitae magnam quo quaerat dignissimos ipsam sunt, itaque beatae, sequi velit! Voluptas magni adipisci mollitia minus, veniam illo excepturi commodi odit nihil tempora eum impedit.
                                      </p>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <div>
                                <h5 className="mb-16">Tabs style 1</h5>
                                <div className="widget-tabs">
                                  <ul className="widget-menu-tab style-1">
                                    <li className="item-title active">
                                      <span className="inner"><span className="h6">Tabs 1</span></span>
                                    </li>
                                    <li className="item-title">
                                      <span className="inner"><span className="h6">Tabs 2</span></span>
                                    </li>
                                  </ul>
                                  <div className="widget-content-tab">
                                    <div className="widget-content-inner active">
                                      <p>
                                        Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quo molestias saepe id dolores at sed, numquam vero, amet iure reiciendis exercitationem ut laudantium! Voluptas tempora architecto dicta ex a eum?
                                        Neque distinctio, deleniti enim, similique accusantium saepe asperiores sed aperiam tenetur itaque ullam quidem qui minus culpa minima, id pariatur unde. Eum, nobis? Animi consequatur et dolorum distinctio veniam assumenda.
                                      </p>
                                    </div>
                                    <div className="widget-content-inner">
                                      <p>
                                        Lorem ipsum dolor sit amet consectetur, adipisicing elit. Repellat fugit doloribus quibusdam a quae? Eveniet modi obcaecati, quis a debitis minima! Optio libero quam vitae expedita quisquam minus voluptatem debitis?
                                        Aspernatur minima reprehenderit culpa rerum, asperiores recusandae. Sunt molestias fugiat impedit, porro itaque iusto dolor consectetur excepturi, tenetur quae sed architecto ab explicabo voluptate at modi! Expedita quisquam accusantium quas.
                                        Aliquam placeat beatae iste eos optio enim in, aperiam ipsa qui similique sapiente, quos exercitationem tempore, obcaecati libero quas aut repellendus rerum ab vitae dicta dolor a dignissimos modi. Maxime.
                                        Pariatur harum mollitia numquam impedit vitae magnam quo quaerat dignissimos ipsam sunt, itaque beatae, sequi velit! Voluptas magni adipisci mollitia minus, veniam illo excepturi commodi odit nihil tempora eum impedit.
                                      </p>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="col-xl-4 mb-20">
                            <div className="wg-box h-full">
                              <h3>Typography</h3>
                              <p>Display Headings</p>
                              <h1>h1</h1>
                              <h2>h2</h2>
                              <h3>h3</h3>
                              <h4>h4</h4>
                              <h5>h5</h5>
                              <h6>h5</h6>
                              <div className="body-title">body title</div>
                              <div className="body-title-2">body title 2</div>
                              <div className="body-text">body text</div>
                              <div className="text-tiny">text tiny</div>
                            </div>
                          </div>
                          <div className="col-xl-4 mb-20">
                            <div className="wg-box h-full">
                              <h3 className="mb-16">Other</h3>
                              <div>
                                <h5 className="mb-10">Rating</h5>
                                <div className="flex items-center gap10">
                                  <p>Rating default</p>
                                  <div className="ratings">
                                    <i className="icon-star1 active"></i>
                                    <i className="icon-star1 active"></i>
                                    <i className="icon-star1 active"></i>
                                    <i className="icon-star1 active"></i>
                                    <i className="icon-star1"></i>
                                  </div>
                                </div>
                                <div className="flex items-center gap10">
                                  <p>Rating has number</p>
                                  <div className="rating-number">
                                    <div className="icon">
                                      <i className="icon-star1"></i>
                                    </div>
                                    <div className="number body-text">4.7</div>
                                  </div>
                                </div>
                              </div>
                              <div>
                                <h5 className="mb-10">List box text</h5>
                                <div className="list-box-value mb-10">
                                  <div className="box-value-item"><div className="body-text">EU - 38.5</div></div>
                                  <div className="box-value-item"><div className="body-text">EU - 39</div></div>
                                  <div className="box-value-item"><div className="body-text">EU - 40</div></div>
                                  <div className="box-value-item"><div className="body-text">EU - 38.5</div></div>
                                </div>
                              </div>
                              <div>
                                <h5 className="mb-10">List icon function</h5>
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
                            </div>
                          </div>
                          <div className="col-xl-4 mb-20">
                            <div className="wg-box h-full">
                              <h3>Box icon</h3>
                              <div className="">
                                <p>Change number up</p>
                                <div className="box-icon-trending up">
                                  <i className="icon-trending-up"></i>
                                  <div className="body-title number">1.56%</div>
                                </div>
                                <div className="flex items-center gap10">
                                  <h4>$37,802</h4>
                                  <div className="box-icon-trending up">
                                    <i className="icon-trending-up"></i>
                                    <div className="body-title number">1.56%</div>
                                  </div>
                                  <div className="text-tiny">since last weekend</div>
                                </div>
                              </div>
                              <div className="">
                                <p>No-change number</p>
                                <div className="box-icon-trending">
                                  <i className="icon-trending-up"></i>
                                  <div className="body-title number">0.00%</div>
                                </div>
                                <div className="flex items-center gap10">
                                  <h4>$37,802</h4>
                                  <div className="box-icon-trending">
                                    <i className="icon-trending-up"></i>
                                    <div className="body-title number">0.00%</div>
                                  </div>
                                  <div className="text-tiny">since last weekend</div>
                                </div>
                              </div>
                              <div className="">
                                <p>Change number down</p>
                                <div className="box-icon-trending down">
                                  <i className="icon-trending-down"></i>
                                  <div className="body-title number">1.56%</div>
                                </div>
                                <div className="flex items-center gap10">
                                  <h4>$37,802</h4>
                                  <div className="box-icon-trending down">
                                    <i className="icon-trending-down"></i>
                                    <div className="body-title number">1.56%</div>
                                  </div>
                                  <div className="text-tiny">since last weekend</div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="col-xl-4 mb-20">
                            <div className="wg-box h-full">
                              <h3>Breadcrumb</h3>
                              <ul className="breadcrumbs flex items-center flex-wrap justify-start gap10">
                                <li>
                                  <Link to="/admin/home"><div className="text-tiny">Dashboard</div></Link>
                                </li>
                                <li>
                                  <i className="icon-chevron-right"></i>
                                </li>
                                <li>
                                  <Link to="#"><div className="text-tiny">Ecommerce</div></Link>
                                </li>
                                <li>
                                  <i className="icon-chevron-right"></i>
                                </li>
                                <li>
                                  <div className="text-tiny">Add product</div>
                                </li>
                              </ul>
                              <ul className="breadcrumbs flex items-center flex-wrap justify-start gap10">
                                <li>
                                  <Link to="/admin/home"><div className="text-tiny">Dashboard</div></Link>
                                </li>
                                <li>
                                  <i className="icon-chevron-right"></i>
                                </li>
                                <li>
                                  <div className="text-tiny">Setting</div>
                                </li>
                              </ul>
                            </div>
                          </div>
                          <div className="col-xl-4 mb-20">
                            <div className="wg-box h-full">
                              <h3>Gallery item</h3>
                              <div className="row">
                                <div className="col-xl-12 mb-20">
                                  <div className="flex">
                                    <Link to="#" className="gallery-item">
                                      <div className="image">
                                        <img src={`${frontEndBaseUrl}adminAssets/images/images-section/all-gallery-4.png`} alt="gallery_img" />
                                      </div>
                                      <div className="text-tiny">Feed for dogs and cats – Brit</div>
                                    </Link>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="col-12 mb-20">
                            <div className="wg-box h-full">
                              <h3>Product item</h3>
                              <div className="row">
                                <div className="col-12 mb-20">
                                  <div className="product-item">
                                    <div className="image">
                                      <img src={`${frontEndBaseUrl}adminAssets/images/products/1.png`} alt="product_img" />
                                    </div>
                                    <div className="flex items-center justify-between flex-grow">
                                      <div className="name">
                                        <Link to="product-list.html" className="body-title-2">Patimax Fragrance Long...</Link>
                                        <div className="text-tiny mt-3">100 Items</div>
                                      </div>
                                      <div>
                                        <div className="text-tiny mb-3">Coupon Code</div>
                                        <div className="body-text">Sflat</div>
                                      </div>
                                      <div className="country">
                                        <img src={`${frontEndBaseUrl}adminAssets/images/country/2.png`} alt="country_img" />
                                      </div>
                                      <div>
                                        <div className="body-title-2 mb-3">-15%</div>
                                        <div className="text-tiny">$27.00</div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="col-12 mb-20">
                            <div className="wg-box h-full">
                              <h3>Country item</h3>
                              <div className="row">
                                <div className="col-12 mb-20">
                                  <div className="country-item">
                                    <div className="image">
                                      <img src={`${frontEndBaseUrl}adminAssets/images/country/6.png`} alt="country_img" />
                                    </div>
                                    <div className="flex-grow flex items-center justify-between">
                                      <Link to="countries.html" className="body-text name">Turkish Flag</Link>
                                      <div className="box-icon-trending up">
                                        <i className="icon-trending-up"></i>
                                      </div>
                                      <div className="body-text number">6,972</div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="col-12 mb-20">
                            <div className="wg-box h-full">
                              <h3>Shop item</h3>
                              <div className="row">
                                <div className="col-12 mb-20">
                                  <div className="shop-item">
                                    <div className="image">
                                      <img src={`${frontEndBaseUrl}adminAssets/images/shop/1.png`} alt="shop_img" />
                                    </div>
                                    <div className="flex-grow flex items-center justify-between gap20">
                                      <div>
                                        <Link to="#" className="body-text name">Robert</Link>
                                        <div className="text-tiny mt-4">73 Purchases</div>
                                      </div>
                                      <div className="body-text">Kitchen, Pets</div>
                                      <div className="body-text">$1,000</div>
                                      <div className="flex items-center justify-between gap10">
                                        <div className="progress-level-bar">
                                          <span data-progress="29" data-max="70" className="" style={{"width": "41.4286%"}}></span>
                                        </div>
                                        <div className="text-tiny">100%</div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="col-12 mb-20">
                            <div className="wg-box h-full">
                              <h3>Comment item</h3>
                              <div className="row">
                                <div className="col-12 mb-20">
                                  <div className="comment-item">
                                    <div className="image">
                                      <img src={`${frontEndBaseUrl}adminAssets/images/avatar/user-4.png`} alt="avatar_img" />
                                    </div>
                                    <div className="">
                                      <div className="mb-4 name">
                                        <Link to="all-user.html" className="body-title-2">Devon Lane</Link>
                                      </div>
                                      <div className="ratings mb-10">
                                        <i className="icon-star1 active"></i>
                                        <i className="icon-star1 active"></i>
                                        <i className="icon-star1 active"></i>
                                        <i className="icon-star1 active"></i>
                                        <i className="icon-star1"></i>
                                      </div>
                                      <div className="text-tiny">Morbi eget commodo diam. Praesent dignissim purus ac turpis porta</div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="col-12 mb-20">
                            <div className="wg-box h-full">
                              <h3>Attribute item</h3>
                              <div className="row">
                                <div className="col-12 mb-20">
                                  <div className="attribute-item flex items-center justify-between gap20 mb-10">
                                    <div className="name">
                                      <Link to="add-attributes.html" className="body-title-2">Color</Link>
                                    </div>
                                    <div className="body-text">Blue, green, white</div>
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
                                  <div className="attribute-item flex items-center justify-between gap20">
                                    <div className="name">
                                      <Link to="add-attributes.html" className="body-title-2">Size</Link>
                                    </div>
                                    <div className="body-text">S, M, L, XL</div>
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
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="col-12">
                            <div className="wg-box h-full">
                              <h3>Roadmap</h3>
                              <div className="road-map">
                                <div className="road-map-item active">
                                  <div className="icon"><i className="icon-check"></i></div>
                                  <h6>Receiving orders</h6>
                                  <div className="body-text">05:43 AM</div>
                                </div>
                                <div className="road-map-item active">
                                  <div className="icon"><i className="icon-check"></i></div>
                                  <h6>Order processing</h6>
                                  <div className="body-text">01:21 PM</div>
                                </div>
                                <div className="road-map-item active">
                                  <div className="icon"><i className="icon-check"></i></div>
                                  <h6>Being delivered</h6>
                                  <div className="body-text">Processing</div>
                                </div>
                                <div className="road-map-item">
                                  <div className="icon"><i className="icon-check"></i></div>
                                  <h6>Delivered</h6>
                                  <div className="body-text">Pending</div>
                                </div>
                              </div>
                            </div>
                          </div>

                        </div>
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

          <div className="offcanvas offcanvas-end" tabindex="-1" id="offcanvasRight1">
            <div className="offcanvas-header">
              <h6>Offcanvas</h6>
              <button type="button" className="btn-close text-reset" data-bs-dismiss="offcanvas" aria-label="Close"></button>
            </div>
            <div className="offcanvas-body">
              <p>Offcanvas Right</p>
            </div>
          </div>
          <div className="offcanvas offcanvas-start" tabindex="-1" id="offcanvasStart1">
            <div className="offcanvas-header">
              <h6>Offcanvas</h6>
              <button type="button" className="btn-close text-reset" data-bs-dismiss="offcanvas" aria-label="Close"></button>
            </div>
            <div className="offcanvas-body">
              <p>Offcanvas Left</p>
            </div>
          </div>
          <div className="offcanvas offcanvas-top" tabindex="-1" id="offcanvasTop1">
            <div className="offcanvas-header">
              <h6>Offcanvas</h6>
              <button type="button" className="btn-close text-reset" data-bs-dismiss="offcanvas" aria-label="Close"></button>
            </div>
            <div className="offcanvas-body">
              <p>Offcanvas Top</p>
            </div>
          </div>
          <div className="offcanvas offcanvas-bottom" tabindex="-1" id="offcanvasBottom1">
            <div className="offcanvas-header">
              <h6>Offcanvas</h6>
              <button type="button" className="btn-close text-reset" data-bs-dismiss="offcanvas" aria-label="Close"></button>
            </div>
            <div className="offcanvas-body">
              <p>Offcanvas Bottom</p>
            </div>
          </div>

        </div>
        {/* /#wrapper */}

      </div>
    </>
  )
}

export default AdminComponents