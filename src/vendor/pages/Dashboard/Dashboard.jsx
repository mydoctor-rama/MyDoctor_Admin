import React, { useEffect, useState, useContext } from 'react';
import './Dashboard.css';
import { Link } from 'react-router-dom';
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import sample_img from '../../components/Assets/Images/Home_banner.png';
import verified from '../../components/Assets/Images/verified.png';
import location from '../../components/Assets/Images/location.png';
import search_file from '../../components/Assets/Images/search-file.png';
import contact_card from '../../components/Assets/Images/contact-card.png';
import camera from '../../components/Assets/Images/camera.png';
import discount from '../../components/Assets/Images/discount.png';
import order from '../../components/Assets/Images/order.png';
import motorbike from '../../components/Assets/Images/motorbike.png';
import save from '../../components/Assets/Images/save.png';
import seo from '../../components/Assets/Images/seo.png';
import { FaWhatsapp, FaRegEye } from "react-icons/fa";
import { SlUserFollowing } from "react-icons/sl";
import { IoCallOutline } from "react-icons/io5";
import { FaBoxesPacking } from "react-icons/fa6";
import { AdminSidebarContext } from '../../../context/adminSidebarContext';
import { config } from '../../../config';
import SectionMenuLeft from '../../components/SectionMenuLeft/SectionMenuLeft';
import Loading from '../../../Loading/Loading'
import call_icon from '../../components/Assets/Images/phone.png';

function Dashboard() {
    const [startDate, setStartDate] = React.useState(new Date());
    const [isBusinessOnline, setIsBusinessOnline] = useState(true);

    const [startDatePick, setStartDatePick] = useState(null);
    const [endDate, setEndDate] = useState(null);
    const [isClearBtnShown, setIsClearBtnShown] = useState(false)
    const [storeId, setStoreId] = useState('')
    const [store, setStore] = useState(null)


    const [storeName, setStoreName] = useState('');
    const [storeCreatedAt, setStoreCreatedAt] = useState('');
    const [ownerName, setOwnerName] = useState('');
    const [storeState, setStoreState] = useState('');
    const [storeCity, setStoreCity] = useState('');
    const [storeArea, setStoreArea] = useState('');
    const [storeNearBy, setStoreNearBy] = useState('');
    const [storePin, setStorePin] = useState('');
    const [storeShortDesc, setStoreShortDesc] = useState('');
    const [storeLongDesc, setStoreLongDesc] = useState('');
    const [isLoading, setIsLoading] = useState(false)
    const [isVerified, SetIsVerified] = useState(0)
    const [validityDate, setValidityDate] = useState('')
    const [amountPaid, setAmountPaid] = useState(0)
    const [storeDetails, setStoreDetails] = useState([]);
    const [storeImages, setStoreImages] = useState(null);
    const [storeImagesLogo, setStoreImagesLogo] = useState(null);
    const [storeImagesGallery, setStoreImagesGallery] = useState(null);
    const [storeImagesBanner, setStoreImagesBanner] = useState(null);
    const [storeImagesCover, setStoreImagesCover] = useState(null);
    const [storeOffer, setStoreOffer] = useState(null)
    const [storeProducts, setStoreProducts] = useState(null)
    const [storeDelTitle, setStoreDelTitle] = useState('')
    const [storeDelCharge, setStoreDelCharge] = useState('')
    const [storeGstTitle, setStoreGstTitle] = useState('')
    const [storeGstCharge, setStoreGstCharge] = useState('')
    const [orderCount, setOrderCount] = useState(0)
    const [queriesCount, setQueriesCount] = useState(0)
    const [commentsCount, setCommentsCount] = useState(0)
    const [rating, setRating] = useState(0)
    const [totalViews, setTotalViews] = useState(0)
    const [followers, setFollowers] = useState(0)
    const [calls, setCalls] = useState(0)
    const [chats, setChats] = useState(0)
    const [products, setProducts] = useState(0)
    const [userVendor, setUserVendor] = useState(0)

    const [storeTiming, setStoreTiming] = useState([
        { day: 'Sunday', fromTime: '', toTime: '', isEnabled: true },
        { day: 'Monday', fromTime: '', toTime: '', isEnabled: true },
        { day: 'Tuesday', fromTime: '', toTime: '', isEnabled: true },
        { day: 'Wednesday', fromTime: '', toTime: '', isEnabled: true },
        { day: 'Thursday', fromTime: '', toTime: '', isEnabled: true },
        { day: 'Friday', fromTime: '', toTime: '', isEnabled: true },
        { day: 'Saturday', fromTime: '', toTime: '', isEnabled: true },
    ]);
    const updateDefaultArray = (defaultArray, dataArray) => {
        return defaultArray.map(item => {
            const matchedData = dataArray.find(data => data.day === item.day);

            if (matchedData) {
                return {
                    ...item,
                    fromTime: matchedData.from_time,
                    toTime: matchedData.to_time,
                    isEnabled: matchedData.status === 1,
                };
            }

            return item;
        });
    };

    const fetchOrders = async (storeId) => {
        try {
            const response = await fetch(`${config.backEndBaseUrl}api/user/order/list?s=${storeId}`, {
                headers: {
                    'Content-Type': 'application/json',
                },
                method: 'GET',
            });
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const result = await response.json();
            setOrderCount(result.data.length);
        } catch (error) {
            console.error('Fetching orders failed', error);
        }
    };

    const fetchQueries = async (storeId) => {
        try {
            const response = await fetch(`${config.backEndBaseUrl}api/user/queries?s=${storeId}`, {
                headers: {
                    'Content-Type': 'application/json',
                },
                method: 'GET',
            });
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const result = await response.json();
            setQueriesCount(result.data.length);
        } catch (error) {
            console.error('Fetching orders failed', error);
        }
    };

    const getStoresComments = async (storeId) => {

        try {
            const response = await fetch(`${config.backEndBaseUrl}api/store/comments/${storeId}?status=all`, {
                headers: {
                    'Content-Type': 'application/json',
                },
                method: 'GET',
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const result = await response.json();
            let comments = result.data

            setCommentsCount(comments.length);
            setRating(calculateAverageRating(comments))
        } catch (error) {
            console.error('Fetching banners failed', error);
        }
    };

    const calculateAverageRating = (comments) => {
        if (comments.length === 0) return 0; // Avoid division by zero
        const totalRating = comments.reduce((sum, comment) => sum + comment.rating, 0);
        const averageRating = totalRating / comments.length;
        return averageRating.toFixed(1);
    };


    const toggleBusinessStatus = () => {
        setIsBusinessOnline(!isBusinessOnline);
    };

    let vendor = JSON.parse(localStorage.getItem('vendor'))
    let vendor_id = vendor.uid

    const fetchVendorStore = async (vendor_id) => {
        try {
            const response = await fetch(`${config.backEndBaseUrl}api/user/vendor/store/${vendor_id}`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                },
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const result = await response.json();

            if (result.status) {
                let store_id = result.store_id
                setStoreId(store_id)
            }

        } catch (error) {
            console.error('Error fetching categories:', error);
            // Handle error state or display error message
        }
    }

    const fetchStore = async (uid) => {
        setIsLoading(true)
        try {
            const response = await fetch(`${config.backEndBaseUrl}api/store/${uid}`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                },
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const result = await response.json();

            if (result.status) {
                let store = result.data
                setStoreName(store.name)
                setOwnerName(store.owner_name)
                setStoreShortDesc(store.short_desc)
                setStoreLongDesc(store.long_desc)
                SetIsVerified(store.is_verified)
                setAmountPaid(store.amount_paid)
                setStoreCreatedAt(store.created_at)
                setStoreDetails(store.details)
                setStoreImagesLogo(store.images.logo)
                setStoreImagesGallery(store.images.gallery)
                setStoreImagesBanner(store.images.banner)
                setStoreImagesCover(store.images.cover)
                setStoreOffer(store.offer)
                setStoreProducts(store.products)
                setStoreDelTitle(store.delivery_title)
                setStoreDelCharge(store.delivery_charge)
                setStoreGstTitle(store.gst_title)
                setStoreGstCharge(store.gst_charge)
                setTotalViews(store.total_views)
                setFollowers(store.following_count)
                setCalls(store.total_calls)
                setChats(store.total_chats)
                setProducts(store.products ? store.products.length : 0)


                const originalDate = store.valid_till;
                let formattedDate;
                if (originalDate === null) {
                    formattedDate = '0000-00-00'; // Preserve the original value
                } else {
                    const dateObject = new Date(originalDate);
                    const day = String(dateObject.getDate()).padStart(2, '0');
                    const month = String(dateObject.getMonth() + 1).padStart(2, '0');
                    const year = dateObject.getFullYear();
                    formattedDate = `${year}-${month}-${day}`;
                }
                setValidityDate(formattedDate);

                if (store.address) {
                    setStoreState(store.address.state)
                    setStoreCity(store.address.city)
                    setStoreArea(store.address.area)
                    setStoreNearBy(store.address.near_by)
                    setStorePin(store.address.pincode)
                }
                if (store.time) {
                    setStoreTiming(updateDefaultArray(storeTiming, store.time))
                }
            }

        } catch (error) {
            console.error('Error fetching categories:', error);
            // Handle error state or display error message
        } finally {
            setIsLoading(false)
        }
    };


    const fetchVendor = async (vendor_id) => {
        try {
            const response = await fetch(`${config.backEndBaseUrl}api/user/${vendor_id}`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                },
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const result = await response.json();

            if (result.status) {
                setUserVendor(result.data)
            }

        } catch (error) {
            console.error('Error fetching categories:', error);
            // Handle error state or display error message
        }
    }



    useEffect(() => {
        fetchVendorStore(vendor_id)
        fetchVendor(vendor_id)
    }, [vendor_id])

    useEffect(() => {
        if (storeId != '') {
            fetchOrders(storeId)
            fetchStore(storeId)
            fetchQueries(storeId)
            getStoresComments(storeId)
        }
    }, [storeId])




    // date filter section start
    const handleDateChange = (newStartDate, newEndDate) => {
        let dates = {
            newStartDate: newStartDate,
            newEndDate: newEndDate
        };
        setIsClearBtnShown(true)
    };

    const handleStartDateChange = (date) => {
        setStartDatePick(date);
        handleDateChange(date, endDate);
    };

    const handleEndDateChange = (date) => {
        setEndDate(date);
        handleDateChange(startDate, date);
    };

    const hideClearBtn = () => {
        setIsClearBtnShown(false)
        setStartDatePick(null)
        setEndDate(null)
    }
    // date filter section end

    const { isSidebar } = useContext(AdminSidebarContext);
    const [users, setUsers] = useState([]);

    function calculateDaysLeft(date) {
        // Get today's date
        const today = new Date();

        // Set the target date (December 31, 2024)
        const targetDate = new Date(date);

        // Calculate the difference in milliseconds
        const differenceInTime = targetDate - today;

        // Calculate the difference in days
        const differenceInDays = Math.ceil(differenceInTime / (1000 * 3600 * 24));

        return differenceInDays
    }

    if (isLoading) {
        return (
            <Loading />
        )
    }

    return (
        <>
            <div className="body">
                <div id="wrapper">
                    <div id="page" className="">
                        <div className="layout-wrap">
                            <SectionMenuLeft isUserVendorActive={userVendor.vendor_status}/>
                            <div className="section-content-right">
                                <div className="main-content" style={{ paddingLeft: isSidebar ? '280px' : '0px' }}>
                                    {/* <div className="main-content-inner"> */}
                                    <div className='homeCon'>
                                        <div className="app-container">
                                            {/* Title and Message Section */}
                                            <div className="title-message-section">
                                                <div className="noti-box">
                                                    <Link to='./vendor/notifications'>
                                                        <div className="new-noti-tag">New <br /> Notification</div>
                                                        <div className='noti-cont mb-2 mt-1'>
                                                            <div className='noti-cont-inner'>
                                                                <img src={sample_img} alt="noti-img" />
                                                                <div>
                                                                    <div className="title">Title</div>
                                                                    <div className="message">Message</div>
                                                                </div>
                                                            </div>
                                                            <div className="view-button">View</div>
                                                        </div>
                                                        <div className='noti-cont'>
                                                            <div className='noti-cont-inner'>
                                                                <img src={sample_img} alt="noti-img" />
                                                                <div>
                                                                    <div className="title">Title</div>
                                                                    <div className="message">Message</div>
                                                                </div>
                                                            </div>
                                                            <div className="view-button">View</div>
                                                        </div>
                                                    </Link>
                                                </div>
                                            </div>

                                            {/* Image Banner Section */}
                                            <div className="image-banner-section">
                                                <div className="banner">
                                                    <img src={sample_img} alt="noti-img" />
                                                </div>
                                            </div>
                                            {/* divider */}
                                            <div className="divider">
                                                <div className="end-dots"></div>
                                                <div className="end-dots"></div>
                                                <div className="line-wrap">
                                                    <div className="line"></div>
                                                </div>
                                            </div>
                                            {
                                                userVendor.vendor_status == 'pending' ?
                                                    <div className="custom-alert">
                                                        <div className="custom-alert-content">
                                                            <p>After adding your store, Please contact Adlibadapp</p>
                                                            <img src={call_icon} alt="WhatsApp" className="contact-icon" />
                                                        </div>
                                                    </div> :
                                                    <>
                                                        {/* Business Header */}
                                                        <header className="business-header">
                                                            <div className="business-name">
                                                                {storeName}
                                                                {isVerified == 1 ? <img src={verified} alt="verified" /> : ''}
                                                            </div>
                                                            <div className="business-location"><img src={location} alt="location" />{storeArea}, {storeNearBy}, {storeCity}, {storeState}, {storePin}</div>
                                                        </header>

                                                        {/* Online Business Status */}
                                                        <div className="business-online-status">
                                                            <span className="business-view">Your business is now {isBusinessOnline ? "online" : "offline"}</span>
                                                            <label className="switch">
                                                                <input type="checkbox" checked={isBusinessOnline} onChange={toggleBusinessStatus} />
                                                                <span className="slider"></span>
                                                            </label>
                                                            <span> <Link to={`/store/${storeId}`}>view now</Link> </span>
                                                        </div>

                                                        {/* Business Dates */}
                                                        <div className="business-dates">
                                                            <div>Live on: {storeCreatedAt}</div>
                                                            <div>
                                                                <div>Renewal on: {validityDate == '0000-00-00' ? <b>Not Set</b> : validityDate}</div>
                                                                <div className='days'>
                                                                    {validityDate == '0000-00-00' ? '' : calculateDaysLeft(validityDate) + 'days left'}
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </>
                                            }




                                            {/*Round Button Section (Updated) */}
                                            <div className="button-cont mt-2">
                                                <span className='note'>Note: Please update your business details regularly of get more customers lead.</span>
                                                <div className="button-section">
                                                    <Link className="button-icon" to={`/vendor/store/update/${storeId}?p=sd`}>
                                                        <div className='icons'>
                                                            {/* <div className="disable-icons"></div> */}
                                                            <img src={search_file} alt="search_file" />
                                                        </div>
                                                        <span>Store Details</span>
                                                    </Link>
                                                    <Link className="button-icon" to={storeName && ownerName ? `/vendor/store/update/${storeId}?p=cd` : ''}>
                                                        <div className='icons'>
                                                            {!storeName  ? <div className="disable-icons"></div> : ''}
                                                            <img src={contact_card} alt="search_file" />
                                                        </div>
                                                        <span>Contact Details</span>
                                                    </Link>
                                                    <Link className="button-icon" to={storeDetails ? `/vendor/store/images/${storeId}` : ''}>
                                                        <div className='icons'>
                                                            {storeDetails.storeName ? '' : <div className="disable-icons"></div>}
                                                            <img src={camera} alt="search_file" />
                                                        </div>
                                                        <span>Add Photos</span>
                                                    </Link>
                                                    <Link className="button-icon" to={storeImagesLogo || storeImagesGallery || storeImagesBanner || storeImagesCover ? `/vendor/store/update/${storeId}?p=of` : ''}>
                                                        <div className='icons'>
                                                            {storeImagesLogo  || storeImagesGallery || storeImagesBanner || storeImagesCover ? '' : <div className="disable-icons"></div>}
                                                            <img src={discount} alt="search_file" />
                                                        </div>
                                                        <span>Add Offers</span>
                                                    </Link>
                                                    <Link className="button-icon" to={storeOffer ? `/vendor/store/products/${storeId}` : ''}>
                                                        <div className='icons'>
                                                            {storeOffer ? '' : <div className="disable-icons"></div>}
                                                            <img src={order} alt="search_file" />
                                                        </div>
                                                        <span>Product / Services</span>
                                                    </Link>
                                                    <Link className="button-icon" to={storeProducts ? `/vendor/store/update/${storeId}?p=dl` : ''}>
                                                        <div className='icons'>
                                                            {storeProducts ? '' : <div className="disable-icons"></div>}
                                                            <img src={motorbike} alt="search_file" />
                                                        </div>
                                                        <span>Delivery Charges</span>
                                                    </Link>
                                                    <Link className="button-icon" to={storeDelTitle || storeDelCharge ? `/vendor/store/update/${storeId}?p=tx` : ''}>
                                                        <div className='icons'>
                                                            {storeDelTitle == 'gst' && storeDelCharge == 0 ? '' : <div className="disable-icons"></div>}
                                                            <img src={save} alt="search_file" />
                                                        </div>
                                                        <span>GST Charges</span>
                                                    </Link>
                                                    <Link className="button-icon" to={storeGstTitle || storeGstCharge ? `/vendor/store/update/${storeId}?p=sed` : ''}>
                                                        <div className='icons'>
                                                            {storeDelTitle == 'gst' && storeDelCharge == 0 ? '' : <div className="disable-icons"></div>}
                                                            <img src={seo} alt="search_file" />
                                                        </div>
                                                        <span>SEO Details</span>
                                                    </Link>
                                                </div>
                                            </div>

                                            {/* divider */}
                                            <div className="divider">
                                                <div className="end-dots"></div>
                                                <div className="end-dots"></div>
                                                <div className="line-wrap">
                                                    <div className="line"></div>
                                                </div>
                                            </div>

                                            {/* Analytical Reports Section */}
                                            <div className="analytics-section">
                                                <span>Analytical Reports</span>
                                                <div className="analytics-header">
                                                    <div className="date-pick">
                                                        {/* date filter */}
                                                        <div className='DatePicker-wrap'>
                                                            <DatePicker id="startDate" selected={startDatePick} onChange={handleStartDateChange} dateFormat="dd MMM yyyy" placeholderText="Start Date" autoComplete='off' className="calendar-picker" />
                                                            <DatePicker id="endDate" selected={endDate} onChange={handleEndDateChange} dateFormat="dd MMM yyyy" placeholderText="End Date" autoComplete='off' className="calendar-picker" />
                                                            {
                                                                isClearBtnShown
                                                                &&
                                                                <button className='btn btn-lg'
                                                                    style={{ width: 'fit-content', padding: '2px 8px', fontSize: '10px', backgroundColor: '#505356', color: '#fff' }}
                                                                    onClick={() => hideClearBtn()}>
                                                                    Clear
                                                                </button>
                                                            }
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="analytics-data">
                                                    <Link to={`/vendor/orders/${storeId}`} className="box red">My Orders <div style={{ marginTop: '3px' }}>{orderCount}</div></Link>
                                                    <Link to={`/vendor/enquiries/${storeId}`} className="box red">Enquiry <div style={{ marginTop: '3px', }}>{queriesCount}</div></Link>
                                                    <Link to={`/vendor/comments/${storeId}`} className="box red">
                                                        <div className='comments'>
                                                            <span className='box green'> {rating} ★ </span>
                                                            Comments {commentsCount}
                                                        </div>
                                                    </Link>
                                                </div>

                                                {/* Additional Data */}
                                                <div className="additional-analytics">
                                                    <div className="date-pick">
                                                        {/* date filter */}
                                                        <div className='DatePicker-wrap'>
                                                            <DatePicker id="startDate" selected={startDatePick} onChange={handleStartDateChange} dateFormat="dd MMM yyyy" placeholderText="Start Date" autoComplete='off' className="calendar-picker" />
                                                            <DatePicker id="endDate" selected={endDate} onChange={handleEndDateChange} dateFormat="dd MMM yyyy" placeholderText="End Date" autoComplete='off' className="calendar-picker" />
                                                            {
                                                                isClearBtnShown
                                                                &&
                                                                <button className='btn btn-lg'
                                                                    style={{ width: 'fit-content', padding: '2px 8px', fontSize: '10px', backgroundColor: '#505356', color: '#fff' }}
                                                                    onClick={() => hideClearBtn()}>
                                                                    Clear
                                                                </button>
                                                            }
                                                        </div>
                                                    </div>
                                                    <div className='data-additional'> <div className="data-additional-icon"><FaRegEye /></div>Total Views: {totalViews}</div>
                                                    <div className='data-additional'> <div className="data-additional-icon"><SlUserFollowing /></div>Followers: {followers}</div>
                                                    <div className='data-additional'> <div className="data-additional-icon"><IoCallOutline /></div>Call Received: {calls}</div>
                                                    <div className='data-additional'> <div className="data-additional-icon"><FaWhatsapp /></div>WhatsApp Count: {chats}</div>
                                                    <div className='data-additional'> <div className="data-additional-icon"><FaBoxesPacking /></div>Product/Services Count: {products}</div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    {/* </div> */}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default Dashboard;