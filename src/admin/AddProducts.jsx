import React from 'react';
import { Link } from 'react-router-dom';
import { config } from '../config';


function AddProducts() {

  const { frontEndBaseUrl } = config;

  return (
    <>
      <div class="body">

        {/*#wrapper */}
        <div id="wrapper">
          {/*#page */}
          <div id="page" class="">
            {/*layout-wrap */}
            <div class="layout-wrap">
              {/*preload */}
              <div id="preload" class="preload-container">
                <div class="preloading">
                  <span></span>
                </div>
              </div>
              {/*/preload */}
              {/*section-menu-left */}
              <div class="section-menu-left">
                <div class="box-logo">
                  <Link to="/admin/home" id="site-logo-inner">
                    <img class="" id="logo_header" alt="logo_header" src={`${frontEndBaseUrl}adminAssets/images/logo.png`} data-light={`${frontEndBaseUrl}adminAssets/images/logo/logo.png`} data-dark={`${frontEndBaseUrl}adminAssets/images/logo/logo-dark.png`} />
                  </Link>
                  <div class="button-show-hide">
                    <i class="icon-menu-left"></i>
                  </div>
                </div>
                <div class="center">
                  <div class="center-item">
                    <div class="center-heading">Main Home</div>
                    <ul class="menu-list">
                      <li class="menu-item active">
                        <Link to="/admin/home" class="menu-item-button">
                          <div class="icon"><i class="icon-menu"></i></div>
                          <div class="text">Dashboard</div>
                        </Link>
                      </li>
                    </ul>
                  </div>
                  <div class="center-item">
                    <div class="center-heading">All page</div>
                    <ul class="menu-list">

                      <li class="menu-item has-children">
                        <Link to="javascript:void(0);" class="menu-item-button">
                          <div class="icon"><i class="icon-layers"></i></div>
                          <div class="text">Category</div>
                        </Link>
                        <ul class="sub-menu">
                          <li class="sub-menu-item">
                            <Link to="category-list.html" class="">
                              <div class="text">Category list</div>
                            </Link>
                          </li>
                          <li class="sub-menu-item">
                            <Link to="new-category.html" class="">
                              <div class="text">Add category</div>
                            </Link>
                          </li>
                        </ul>
                      </li>
                      <li class="menu-item has-children">
                        <Link to="javascript:void(0);" class="menu-item-button">
                          <div class="icon"><i class="icon-file"></i></div>
                          <div class="text">Sub Category</div>
                        </Link>
                        <ul class="sub-menu">
                          <li class="sub-menu-item">
                            <Link to="sub-category-list.html" class="">
                              <div class="text">Sub Category List</div>
                            </Link>
                          </li>
                          <li class="sub-menu-item">
                            <Link to="sub-category.html" class="">
                              <div class="text">Add Sub Category</div>
                            </Link>
                          </li>
                        </ul>
                      </li>
                      <li class="menu-item has-children">
                        <Link to="javascript:void(0);" class="menu-item-button">
                          <div class="icon"><i class="icon-shopping-cart"></i></div>
                          <div class="text">Store</div>
                        </Link>
                        <ul class="sub-menu">
                          <li class="sub-menu-item">
                            <Link to="#" class="">
                              <div class="text">Store List</div>
                            </Link>
                          </li>
                          <li class="sub-menu-item">
                            <Link to="add-product.html" class="">
                              <div class="text">Add Store</div>
                            </Link>
                          </li>
                        </ul>
                      </li>
                      <li class="menu-item ">
                        <Link to="javascript:void(0);" class="menu-item-button">
                          <div class="icon"><i class="icon-file"></i></div>
                          <div class="text">Promotion</div>
                        </Link>
                      </li>
                      <li class="menu-item">
                        <Link to="javascript:void(0);" class="menu-item-button">
                          <div class="icon"><i class="icon-alert-octagon"></i></div>
                          <div class="text">Notifications</div>
                        </Link>
                      </li>
                    </ul>
                  </div>
                  <div class="center-item">
                    <div class="center-heading">Support</div>
                    <ul class="menu-list">
                      <li class="menu-item">
                        <Link to="#" class="">
                          <div class="icon"><i class="icon-help-circle"></i></div>
                          <div class="text">Help center</div>
                        </Link>
                      </li>
                      <li class="menu-item">
                        <Link to="#" class="">
                          <div class="icon">
                            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <path d="M15.7727 4.27031C15.025 3.51514 14.1357 2.91486 13.1558 2.50383C12.1758 2.09281 11.1244 1.87912 10.0617 1.875H10C7.84512 1.875 5.77849 2.73102 4.25476 4.25476C2.73102 5.77849 1.875 7.84512 1.875 10V14.375C1.875 14.8723 2.07254 15.3492 2.42417 15.7008C2.77581 16.0525 3.25272 16.25 3.75 16.25H5C5.49728 16.25 5.9742 16.0525 6.32583 15.7008C6.67746 15.3492 6.875 14.8723 6.875 14.375V11.25C6.875 10.7527 6.67746 10.2758 6.32583 9.92417C5.9742 9.57254 5.49728 9.375 5 9.375H3.15313C3.27366 8.07182 3.76315 6.83 4.56424 5.79508C5.36532 4.76016 6.44481 3.97502 7.67617 3.53169C8.90753 3.08836 10.2398 3.0052 11.5167 3.29196C12.7936 3.57872 13.9624 4.22352 14.8859 5.15078C16.0148 6.28539 16.7091 7.78052 16.8477 9.375H15C14.5027 9.375 14.0258 9.57254 13.6742 9.92417C13.3225 10.2758 13.125 10.7527 13.125 11.25V14.375C13.125 14.8723 13.3225 15.3492 13.6742 15.7008C14.0258 16.0525 14.5027 16.25 15 16.25H16.875C16.875 16.7473 16.6775 17.2242 16.3258 17.5758C15.9742 17.9275 15.4973 18.125 15 18.125H10.625C10.4592 18.125 10.3003 18.1908 10.1831 18.3081C10.0658 18.4253 10 18.5842 10 18.75C10 18.9158 10.0658 19.0747 10.1831 19.1919C10.3003 19.3092 10.4592 19.375 10.625 19.375H15C15.8288 19.375 16.6237 19.0458 17.2097 18.4597C17.7958 17.8737 18.125 17.0788 18.125 16.25V10C18.1291 8.93717 17.9234 7.88398 17.5197 6.90077C17.1161 5.91757 16.5224 5.02368 15.7727 4.27031ZM5 10.625C5.16576 10.625 5.32473 10.6908 5.44194 10.8081C5.55915 10.9253 5.625 11.0842 5.625 11.25V14.375C5.625 14.5408 5.55915 14.6997 5.44194 14.8169C5.32473 14.9342 5.16576 15 5 15H3.75C3.58424 15 3.42527 14.9342 3.30806 14.8169C3.19085 14.6997 3.125 14.5408 3.125 14.375V10.625H5ZM15 15C14.8342 15 14.6753 14.9342 14.5581 14.8169C14.4408 14.6997 14.375 14.5408 14.375 14.375V11.25C14.375 11.0842 14.4408 10.9253 14.5581 10.8081C14.6753 10.6908 14.8342 10.625 15 10.625H16.875V15H15Z" fill="#111111" />
                            </svg>
                          </div>
                          <div class="text">FAQs</div>
                        </Link>
                      </li>
                      <li class="menu-item">
                        <Link to="#" class="">
                          <div class="icon">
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
                          <div class="text">Privacy policy</div>
                        </Link>
                      </li>
                    </ul>
                  </div>
                  <div class="center-item">
                    <div class="center-heading">Connect us</div>
                    <ul class="wg-social">
                      <li>
                        <Link to="#"><i class="icon-facebook"></i></Link>
                      </li>
                      <li class="active">
                        <Link to="#"><i class="icon-twitter"></i></Link>
                      </li>
                      <li>
                        <Link to="#"><i class="icon-linkedin"></i></Link>
                      </li>
                      <li>
                        <Link to="#"><i class="icon-instagram"></i></Link>
                      </li>
                    </ul>
                  </div>
                </div>
                <div class="bot text-center">
                  <div class="wrap">
                    <div class="mb-20">
                      <img src={`${frontEndBaseUrl}adminAssets/images/menu-left/img-bot.png`} alt="img-bot" />
                    </div>
                    <div class="mb-20">
                      <h6>Hi, how can we help?</h6>
                      <div class="text">Contact us if you have any assistance, we will contact you as soon as possible</div>
                    </div>
                    <Link to="#" class="tf-button w-full">Contact</Link>
                  </div>
                </div>
              </div>
              {/*/section-menu-left */}

              {/*section-content-right */}
              <div class="section-content-right">
                {/*header-dashboard */}
                <div class="header-dashboard">
                  <div class="wrap">
                    <div class="header-left">
                      <Link to="/admin/home">
                        <img class="" id="logo_header_mobile" alt="logo_header_mobile" src={`${frontEndBaseUrl}adminAssets/images/logo/logo.png`} data-light={`${frontEndBaseUrl}adminAssets/images/logo/logo.png`} data-dark={`${frontEndBaseUrl}adminAssets/images/logo/logo-dark.png`} data-width="154px" data-height="52px" data-retina={`${frontEndBaseUrl}adminAssets/images/logo/logo@2x.png`} />
                      </Link>
                      <div class="button-show-hide">
                        <i class="icon-menu-left"></i>
                      </div>
                      <form class="form-search flex-grow">
                        <fieldset class="name">
                          <input type="text" placeholder="Search here..." class="show-search" name="name" tabindex="2" value="" aria-required="true" required="" />
                        </fieldset>
                        <div class="button-submit">
                          <button class="" type="submit"><i class="icon-search"></i></button>
                        </div>
                        <div class="box-content-search" id="box-content-search">
                          <ul class="mb-24">
                            <li class="mb-14">
                              <div class="body-title">Top selling product</div>
                            </li>
                            <li class="mb-14">
                              <div class="divider"></div>
                            </li>
                            <li>
                              <ul>
                                <li class="product-item gap14 mb-10">
                                  <div class="image no-bg">
                                    <img src={`${frontEndBaseUrl}adminAssets/images/products/17.png`} alt="product_img" />
                                  </div>
                                  <div class="flex items-center justify-between gap20 flex-grow">
                                    <div class="name">
                                      <Link to="#" class="body-text">Dog Food Rachael Ray Nutrish®</Link>
                                    </div>
                                  </div>
                                </li>
                                <li class="mb-10">
                                  <div class="divider"></div>
                                </li>
                                <li class="product-item gap14 mb-10">
                                  <div class="image no-bg">
                                    <img src={`${frontEndBaseUrl}adminAssets/images/products/18.png`} alt="product_img" />
                                  </div>
                                  <div class="flex items-center justify-between gap20 flex-grow">
                                    <div class="name">
                                      <Link to="#" class="body-text">Natural Dog Food Healthy Dog Food</Link>
                                    </div>
                                  </div>
                                </li>
                                <li class="mb-10">
                                  <div class="divider"></div>
                                </li>
                                <li class="product-item gap14">
                                  <div class="image no-bg">
                                    <img src={`${frontEndBaseUrl}adminAssets/images/products/19.png`} alt="product_img" />
                                  </div>
                                  <div class="flex items-center justify-between gap20 flex-grow">
                                    <div class="name">
                                      <Link to="#" class="body-text">Freshpet Healthy Dog Food and Cat</Link>
                                    </div>
                                  </div>
                                </li>
                              </ul>
                            </li>
                          </ul>
                          <ul class="">
                            <li class="mb-14">
                              <div class="body-title">Order product</div>
                            </li>
                            <li class="mb-14">
                              <div class="divider"></div>
                            </li>
                            <li>
                              <ul>
                                <li class="product-item gap14 mb-10">
                                  <div class="image no-bg">
                                    <img src={`${frontEndBaseUrl}adminAssets/images/products/20.png`} alt="product_img" />
                                  </div>
                                  <div class="flex items-center justify-between gap20 flex-grow">
                                    <div class="name">
                                      <Link to="#" class="body-text">Sojos Crunchy Natural Grain Free...</Link>
                                    </div>
                                  </div>
                                </li>
                                <li class="mb-10">
                                  <div class="divider"></div>
                                </li>
                                <li class="product-item gap14 mb-10">
                                  <div class="image no-bg">
                                    <img src={`${frontEndBaseUrl}adminAssets/images/products/21.png`} alt="product_img" />
                                  </div>
                                  <div class="flex items-center justify-between gap20 flex-grow">
                                    <div class="name">
                                      <Link to="#" class="body-text">Kristin Watson</Link>
                                    </div>
                                  </div>
                                </li>
                                <li class="mb-10">
                                  <div class="divider"></div>
                                </li>
                                <li class="product-item gap14 mb-10">
                                  <div class="image no-bg">
                                    <img src={`${frontEndBaseUrl}adminAssets/images/products/22.png`} alt="product_img" />
                                  </div>
                                  <div class="flex items-center justify-between gap20 flex-grow">
                                    <div class="name">
                                      <Link to="#" class="body-text">Mega Pumpkin Bone</Link>
                                    </div>
                                  </div>
                                </li>
                                <li class="mb-10">
                                  <div class="divider"></div>
                                </li>
                                <li class="product-item gap14">
                                  <div class="image no-bg">
                                    <img src={`${frontEndBaseUrl}adminAssets/images/products/23.png`} alt="product_img" />
                                  </div>
                                  <div class="flex items-center justify-between gap20 flex-grow">
                                    <div class="name">
                                      <Link to="#" class="body-text">Mega Pumpkin Bone</Link>
                                    </div>
                                  </div>
                                </li>
                              </ul>
                            </li>
                          </ul>
                        </div>
                      </form>
                    </div>
                    <div class="header-grid">
                      <div class="header-item country">
                        <select class="image-select no-text">
                          <option data-thumbnail={`${frontEndBaseUrl}images/country/3.png`}>IND</option>
                          <option data-thumbnail={`${frontEndBaseUrl}images/country/1.png`}>ENG</option>
                        </select>
                      </div>
                      <div class="header-item button-dark-light">
                        <i class="icon-moon"></i>
                      </div>
                      <div class="popup-wrap noti type-header">
                        <div class="dropdown">
                          <button class="btn btn-secondary dropdown-toggle" type="button" id="dropdownMenuButton1" data-bs-toggle="dropdown" aria-expanded="false">
                            <span class="header-item">
                              <span class="text-tiny">1</span>
                              <i class="icon-bell"></i>
                            </span>
                          </button>
                          <ul class="dropdown-menu dropdown-menu-end has-content" aria-labelledby="dropdownMenuButton1" >
                            <li>
                              <h6>Message</h6>
                            </li>
                            <li>
                              <div class="noti-item w-full wg-user active">
                                <div class="image">
                                  <img src={`${frontEndBaseUrl}adminAssets/images/avatar/user-11.png`} alt="avatar_img" />
                                </div>
                                <div class="flex-grow">
                                  <div class="flex items-center justify-between">
                                    <Link to="#" class="body-title">Cameron Williamson</Link>
                                    <div class="time">10:13 PM</div>
                                  </div>
                                  <div class="text-tiny">Hello?</div>
                                </div>
                              </div>
                            </li>
                            <li>
                              <div class="noti-item w-full wg-user active">
                                <div class="image">
                                  <img src={`${frontEndBaseUrl}adminAssets/images/avatar/user-12.png`} alt="avatar_img" />
                                </div>
                                <div class="flex-grow">
                                  <div class="flex items-center justify-between">
                                    <Link to="#" class="body-title">Ralph Edwards</Link>
                                    <div class="time">10:13 PM</div>
                                  </div>
                                  <div class="text-tiny">Are you there?  interested i this...</div>
                                </div>
                              </div>
                            </li>
                            <li>
                              <div class="noti-item w-full wg-user active">
                                <div class="image">
                                  <img src={`${frontEndBaseUrl}adminAssets/images/avatar/user-13.png`} alt="avatar_img" />
                                </div>
                                <div class="flex-grow">
                                  <div class="flex items-center justify-between">
                                    <Link to="#" class="body-title">Eleanor Pena</Link>
                                    <div class="time">10:13 PM</div>
                                  </div>
                                  <div class="text-tiny">Interested in this loads?</div>
                                </div>
                              </div>
                            </li>
                            <li>
                              <div class="noti-item w-full wg-user active">
                                <div class="image">
                                  <img src={`${frontEndBaseUrl}adminAssets/images/avatar/user-11.png`} alt="avatar_img" />
                                </div>
                                <div class="flex-grow">
                                  <div class="flex items-center justify-between">
                                    <Link to="#" class="body-title">Jane Cooper</Link>
                                    <div class="time">10:13 PM</div>
                                  </div>
                                  <div class="text-tiny">Okay...Do we have a deal?</div>
                                </div>
                              </div>
                            </li>
                            <li><Link to="#" class="tf-button w-full">View all</Link></li>
                          </ul>
                        </div>
                      </div>

                      <div class="header-item button-zoom-maximize">
                        <div class="">
                          <i class="icon-maximize"></i>
                        </div>
                      </div>
                      <div class="popup-wrap user type-header">
                        <div class="dropdown">
                          <button class="btn btn-secondary dropdown-toggle" type="button" id="dropdownMenuButton3" data-bs-toggle="dropdown" aria-expanded="false">
                            <span class="header-user wg-user">
                              <span class="image">
                                <img src={`${frontEndBaseUrl}adminAssets/images/avatar/user-1.png`} alt="avatar_img" />
                              </span>
                              <span class="flex flex-column">
                                <span class="body-title mb-2">Quantum Brize</span>
                                <span class="text-tiny">Admin</span>
                              </span>
                            </span>
                          </button>
                          <ul class="dropdown-menu dropdown-menu-end has-content" aria-labelledby="dropdownMenuButton3" >
                            <li>
                              <Link to="#" class="user-item">
                                <div class="icon">
                                  <i class="icon-user"></i>
                                </div>
                                <div class="body-title-2">Account</div>
                              </Link>
                            </li>
                            <li>
                              <Link to="setting.html" class="user-item">
                                <div class="icon">
                                  <i class="icon-settings"></i>
                                </div>
                                <div class="body-title-2">Setting</div>
                              </Link>
                            </li>
                            <li>
                              <Link to="#" class="user-item">
                                <div class="icon">
                                  <i class="icon-headphones"></i>
                                </div>
                                <div class="body-title-2">Support</div>
                              </Link>
                            </li>
                            <li>
                              <Link to="login.html" class="user-item">
                                <div class="icon">
                                  <i class="icon-log-out"></i>
                                </div>
                                <div class="body-title-2">Log out</div>
                              </Link>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                {/*/header-dashboard */}
                {/*main-content */}
                <div class="main-content">
                  {/*main-content-wrap */}
                  <div class="main-content-inner">
                    <div class="flex items-center flex-wrap justify-between gap20 mb-27">
                      <h3>Add Store</h3>
                      <ul class="breadcrumbs flex items-center flex-wrap justify-start gap10">
                        <li>
                          <Link to="/admin/home"><div class="text-tiny">Dashboard</div></Link>
                        </li>
                        <li>
                          <i class="icon-chevron-right"></i>
                        </li>
                        <li>
                          <Link to="#"><div class="text-tiny">Store</div></Link>
                        </li>
                        <li>
                          <i class="icon-chevron-right"></i>
                        </li>
                        <li>
                          <div class="text-tiny">Add Store</div>
                        </li>
                      </ul>
                    </div>
                    {/*main-content-wrap */}
                    <div class="wg-box">
                      <form class="form-new-product form-style-1" >

                        <fieldset class="name">
                          <div class="body-title">Store name <span class="tf-color-1">*</span></div>
                          <input class="flex-grow" type="text" placeholder="Store name" name="text" tabindex="0" value="" aria-required="true" required="" />
                        </fieldset>

                        <fieldset class="category">
                          <div class="body-title">Select Category <span class="tf-color-1">*</span></div>
                          <div class="select flex-grow">
                            <select class="">
                              <option>Select Category</option>
                              <option> 1</option>
                              <option> 2</option>
                            </select>
                          </div>
                        </fieldset>

                        <fieldset class="category">
                          <div class="body-title">Select Sub-Category </div>
                          <div class="select flex-grow">
                            <select class="">
                              <option>Select Sub-Category</option>
                              <option> 1</option>
                              <option> 2</option>
                            </select>
                          </div>
                        </fieldset>

                        <fieldset class="description">
                          <div class="body-title mb-10">Store Short Description <span class="tf-color-1">*</span></div>
                          <textarea class="mb-10" name="description" placeholder="Store Short Description" tabindex="0" aria-required="true" required=""></textarea>
                          <div class="text-tiny">Do not exceed 100 characters when entering the product name.</div>
                        </fieldset>

                        <fieldset class="name">
                          <div class="body-title">Store Address <span class="tf-color-1">*</span></div>
                          <input class="flex-grow" type="text" placeholder="Store Address state, city, are, near by, pin" name="text" tabindex="0" value="" aria-required="true" required="" />
                          <div class="info-icon">i<span class="tooltip">This is an informative message.</span></div>
                        </fieldset>

                        <fieldset>
                          <div class="body-title">Upload Cover Image <span class="tf-color-1">*</span></div>
                          <div class="upload-image flex-grow">
                            <div class="item up-load">
                              <label class="uploadfile" for="myFile">
                                <span class="icon">
                                  <i class="icon-upload-cloud"></i>
                                </span>
                                <span class="body-text">Drop your images here or select <span class="tf-color">click to browse</span></span>
                                <input type="file" id="myFile" name="filename" />
                              </label>
                            </div>
                          </div>
                        </fieldset>

                        <fieldset>
                          <div class="body-title">Upload Slider Images </div>
                          <div class="upload-image flex-grow">
                            <div class="item up-load">
                              <label class="uploadfile" for="myFile">
                                <span class="icon">
                                  <i class="icon-upload-cloud"></i>
                                </span>
                                <span class="body-text">Drop your images here or select <span class="tf-color">click to browse</span></span>
                                <div class="body-text">You need to add at max 4 images. Pay attention to the quality of the pictures you add, comply with the background color standards. Pictures must be in certain dimensions. Notice that the product shows all the details</div>
                                <input type="file" id="myFile" name="filename" />
                              </label>
                            </div>
                          </div>
                        </fieldset>

                        <fieldset>
                          <div class="body-title">Upload Gallery Images </div>
                          <div class="upload-image flex-grow">
                            <div class="item up-load">
                              <label class="uploadfile" for="myFile">
                                <span class="icon">
                                  <i class="icon-upload-cloud"></i>
                                </span>
                                <span class="body-text">Drop your images here or select <span class="tf-color">click to browse</span></span>
                                <input type="file" id="myFile" name="filename" />
                              </label>
                            </div>
                          </div>
                        </fieldset>

                        <fieldset>
                          <div class="body-title">Store's Time </div>
                          <table class="name1">
                            <tr>
                              <th>Day</th>
                              <th>Opening Time</th>
                              <th>Closing Time</th>
                            </tr>
                            <tr>
                              <td><select class="time-select">
                                <option value="09:00">Sundays</option>
                                <option value="09:00">Monday</option>
                              </select></td>
                              <td><select class="time-select">
                                <option value="09:00">9:00 AM</option>
                                <option value="09:00">10:00 AM</option>
                              </select></td>
                              <td><select class="time-select">
                                <option value="18:00">6:00 PM</option>
                                <option value="09:00">8:00 AM</option>
                              </select></td>
                            </tr>
                            {/*Repeat the above row for each day of the week */}
                          </table>
                        </fieldset>

                        <fieldset class="description">
                          <div class="body-title mb-10">Store Brief Description </div>
                          <textarea class="mb-10" name="description" placeholder="Store Brief Description" tabindex="0" aria-required="true" required=""></textarea>
                          <div class="text-tiny">Do not exceed 100 characters when entering the product name.</div>
                        </fieldset>

                        <fieldset class="name">
                          <div class="body-title">Store Keywords </div>
                          <input class="flex-grow" type="text" placeholder="Store Keywords" name="text" tabindex="0" value="" aria-required="true" required="" />
                        </fieldset>

                        <fieldset>
                          <div class="body-title">Store Verified <span class="tf-color-1">*</span></div>
                          {/*Rectangular switch */}
                          <h2></h2>
                          <label class="switch">
                            <input type="checkbox" checked />
                            <span class="slider round"></span>
                          </label>
                        </fieldset>

                        <fieldset>
                          <div class="body-title">Store Disble/Enble <span class="tf-color-1">*</span></div>
                          {/*Rectangular switch */}
                          <h2></h2>
                          <label class="switch">
                            <input type="checkbox" checked />
                            <span class="slider round"></span>
                          </label>
                        </fieldset>

                        <fieldset>
                          <div class="body-title">Store Social Media </div>
                          {/*Rectangular switch */}
                          <div class="social-input-container" id="social-input-container">
                            {/*Initial social input field */}
                            <div class="social-input">
                              <i class="fab fa-facebook"></i>
                              <input type="text" placeholder="Facebook" />
                            </div>
                          </div>
                          <div class="social-input-container" id="social-input-container">
                            {/*Initial social input field */}
                            <div class="social-input">
                              <i class="fab fa-instagram"></i>
                              <input type="text" placeholder="Instagram" />
                            </div>
                          </div>
                          <button class="add-social-input" onclick="addSocialInput()">Add Social Input</button>
                        </fieldset>

                        <fieldset>
                          <div class="body-title">Product/Service Name </div>
                          <input class="flex-grow" type="text" placeholder="Product/Service Name" name="text" tabindex="0" value="" aria-required="true" required="" />
                        </fieldset>

                        <fieldset class="category">
                          <div class="body-title">Select Product/Service Category </div>
                          <div class="select flex-grow">
                            <select class="">
                              <option>Select Product/Service Category</option>
                              <option> 1</option>
                              <option> 2</option>
                            </select>
                          </div>
                        </fieldset>

                        <fieldset>
                          <div class="body-title">Create New Product/Service Cetagory </div>
                          <input class="flex-grow" type="text" placeholder="Create New Product/Service Cetagory" name="text" tabindex="0" value="" aria-required="true" required="" />
                        </fieldset>

                        <fieldset>
                          <div class="body-title">Price(MRP) </div>
                          <input class="flex-grow" type="text" placeholder="MRP" name="text" tabindex="0" value="" aria-required="true" required="" />
                        </fieldset>

                        <fieldset>
                          <div class="body-title">Discount Amount</div>
                          <input class="flex-grow" type="text" placeholder="Discount in %" name="text" tabindex="0" value="" aria-required="true" required="" />
                        </fieldset>

                        <fieldset>
                          <div class="body-title">Selling Price</div>
                          <input class="flex-grow" type="text" placeholder="Selling Price" name="text" tabindex="0" value="" aria-required="true" required="" />
                        </fieldset>

                        <fieldset>
                          <div class="body-title">Upload Product/Service Images </div>
                          <div class="upload-image flex-grow">
                            <div class="item up-load">
                              <label class="uploadfile" for="myFile">
                                <span class="icon">
                                  <i class="icon-upload-cloud"></i>
                                </span>
                                <span class="body-text">Drop your images here or select <span class="tf-color">click to browse</span></span>
                                <input type="file" id="myFile" name="filename" />
                              </label>
                            </div>
                          </div>
                        </fieldset>


                        <fieldset>
                          <div class="body-title">WhatsApp Number </div>
                          <input class="flex-grow" type="number" placeholder="Compare Price" name="text" tabindex="0" value="" aria-required="true" required="" />
                        </fieldset>

                        <fieldset>
                          <div class="body-title">Phone Number </div>
                          <input class="flex-grow" type="number" placeholder="Compare Price" name="text" tabindex="0" value="" aria-required="true" required="" />
                        </fieldset>

                        <fieldset>
                          <div class="body-title">Product Enble/Disble</div>
                          <p>OFF</p>
                          <label class="switch">
                            <input type="checkbox" checked />
                            <span class="slider round"></span>
                          </label>
                          <p>ON</p>
                        </fieldset>


                        <fieldset>
                          <div class="body-title">Stock </div>

                          <div class="radio-buttons">
                            <div class="item">
                              <input class="" type="radio" name="admin-language" id="admin-language1" checked="" />
                              <label class="" for="admin-language1"><span class="body-title-2">In Stock</span></label>
                            </div>
                            <div class="item">
                              <input class="" type="radio" name="admin-language" id="admin-language2" />
                              <label class="" for="admin-language2"><span class="body-title-2">Out off Stock</span></label>
                            </div>
                          </div>
                        </fieldset>

                        <fieldset>
                          <div class="body-title">Select your Cart </div>
                          <div class="radio-buttons">
                            <div class="item">
                              <input class="" type="radio" name="admin-language" id="admin-language1" checked="" />
                              <label class="" for="admin-language1"><span class="body-title-2">Add To Cart</span></label>
                            </div>
                            <div class="item">
                              <input class="" type="radio" name="admin-language" id="admin-language2" />
                              <label class="" for="admin-language2"><span class="body-title-2">Order Now</span></label>
                            </div>
                            <div class="item">
                              <input class="" type="radio" name="admin-language" id="admin-language2" />
                              <label class="" for="admin-language2"><span class="body-title-2">Book Now</span></label>
                            </div>
                          </div>
                        </fieldset>

                        <div class="bot">
                          <div></div>
                          <button class="tf-button w208" type="submit">Save</button>
                        </div>
                      </form>
                    </div>
                  </div>
                  {/*/main-content-wrap */}
                  {/*bottom-page */}
                  <div class="bottom-page">
                    <div class="body-text">Copyright © 2024 Remos. Developed with</div>
                    <i class="icon-heart"></i>
                    <div class="body-text">by <Link to="">Quanutm Brize </Link> All rights reserved.</div>
                  </div>
                  {/*/bottom-page */}
                </div>
                {/*/main-content */}
              </div>
              {/*/section-content-right */}
            </div>
            {/*/layout-wrap */}
          </div>
          {/*/#page */}
        </div>
        {/*/#wrapper */}


      </div>
    </>
  )
}

export default AddProducts