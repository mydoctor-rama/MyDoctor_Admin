import React from 'react'
import MobileHeader from '../../components/MobileHeader/MobileHeader'
import { sub_category_data } from '../../../ftdSubCatData.js'
import NotiCard from './NotiCard/NotiCard.jsx'
import chat from '../../components/Assets/Images/Chat.png'
import './Notifications.css'
import './mediaQuery.css'


const Notifications = () => {
  
  return (
    <div>
   
      <MobileHeader title={"Notification"} link={"/vendor"} />
        {
          sub_category_data.length>0?<div className="notification-body">
              {
                sub_category_data.map((e)=>{
                  return (
                    <NotiCard image={e.image} title={e.name} time={e.sub_category} />
                  )
                })
              }
          </div>
          
          
          :
          
          
          <div className="no-Notification">
            <img src={chat} alt="" />
            <h4>No Notifications</h4>
            <p>We’ll let you know when there will be something to update you.</p>

          </div>
        }
    </div>
  )
}

export default Notifications