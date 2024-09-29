import React, { useEffect, useState } from 'react'
import MobileHeader from '../../components/MobileHeader/MobileHeader'
import { sub_category_data } from '../../../ftdSubCatData.js'
import NotiCard from './NotiCard/NotiCard.jsx'
import chat from '../../components/Assets/Images/Chat.png'
import './Notification.css'
import './mediaQuery.css'
import { config } from '../../../config.js'

const Notification = () => {

    const [notification,setNotification] = useState([]);

    const getNotification = async () => {

		try {
			const response = await fetch(`${config.backEndBaseUrl}api/user/notifications`, {
				headers: {
					'Content-Type': 'application/json',
				},
				method: 'GET',
			});

			if (!response.ok) {
				throw new Error(`HTTP error! status: ${response.status}`);
			}

			const result = await response.json();
			if(result.status){
                setNotification(result.data)
            }

		} catch (error) {
			console.error('Fetching banners failed', error);
		}
	};

    useEffect(() => {
        getNotification()
    }, [])


    return (
        <div>

            <MobileHeader title={"Notification"} />
            {
                notification.length > 0 ? <div className="notification-body">
                    {
                        notification.map((e) => {
                            return (
                                <NotiCard image={e.img_path} title={e.title} message={e.message} url={e.url} time={e.created_at} />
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

export default Notification