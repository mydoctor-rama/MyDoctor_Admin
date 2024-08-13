import React from 'react'
import './OrderHistory.css'
import './mediaQuery.css'
import MobileHeader from '../../components/MobileHeader/MobileHeader'
import { IoIosArrowDown, IoIosArrowForward } from 'react-icons/io'
import { sub_category_data } from '../../../ftdSubCatData.js'
import image from '../../components/Assets/Images/card1.png'


const OrderHistory = () => {

    return (
        <>
            <MobileHeader title={"My Orders"} />
            <div className='order-history'>
                <div className="top-actions flex-boxes">
                    <h4>Order History</h4>
                    <p>sort <IoIosArrowDown /> </p>
                </div>
                <div className="orders-list">
                    {
                        sub_category_data.map((e) => {
                            return <div className="date-box">
                                <p className='buy-date'>10/2/2024</p>
                                <div className="detail-box flex-boxes ">
                                    <h4 className='order-id'>#XXYXYZ</h4>
                                    <p className='details'>Details <span><IoIosArrowForward /></span> </p>
                                </div>
                                <div className='order-card'>
                                    <div className="rows">
                                        <img src={image} alt="" />
                                    </div>
                                    <div className="text rows">
                                        <h4>Air Force One</h4>
                                        <p className='quantity'>Quantity: {e.sub_category} | $99</p>
                                    </div>
                                </div>

                                <div className='order-card'>
                                    <div className="rows">
                                        <img src={image} alt="" />
                                    </div>
                                    <div className="text rows">
                                        <h4>Air Force One</h4>
                                        <p className='quantity'>Quantity: {e.sub_category} | $99</p>
                                    </div>
                                </div>
                            </div>
                        })
                    }
                </div>
            </div>
        </>
    )
}

export default OrderHistory