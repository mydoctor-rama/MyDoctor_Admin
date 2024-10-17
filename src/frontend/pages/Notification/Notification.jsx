import React, { useEffect, useState } from 'react';
import MobileHeader from '../../components/MobileHeader/MobileHeader';
import chat from '../../components/Assets/Images/Chat.png';
import NotiCard from './NotiCard/NotiCard.jsx';
import './notification.css';
import './mediaQuery.css';
import { config } from '../../../config.js';

const Notification = () => {
    const [notification, setNotification] = useState([]);

    const getNotification = () => {
        // Retrieve stored notification IDs
        const deletedIds = JSON.parse(localStorage.getItem('deletedNotifications')) || [];
        
        // Attempt to retrieve notifications from local storage
        const storedNotifications = JSON.parse(localStorage.getItem('notifications')) || [];
        
        // Filter out deleted notifications
        const filteredNotifications = storedNotifications.filter(noti => !deletedIds.includes(noti.uid));
        setNotification(filteredNotifications);
    };

    const fetchNotificationsFromAPI = async () => {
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
            if (result.status) {
                // Store notifications in local storage
                localStorage.setItem('notifications', JSON.stringify(result.data));
                getNotification(); // Refresh notifications after fetching
            }
        } catch (error) {
            console.error('Fetching notifications failed', error);
        }
    };

    const removeNotification = (uid) => {
        // Remove the notification from the state and local storage
        setNotification((prevNotifications) => {
            const updatedNotifications = prevNotifications.filter(notification => notification.uid !== uid);
            
            // Update local storage for notifications
            localStorage.setItem('notifications', JSON.stringify(updatedNotifications));

            // Update deleted notification IDs in local storage
            const deletedIds = JSON.parse(localStorage.getItem('deletedNotifications')) || [];
            deletedIds.push(uid);
            localStorage.setItem('deletedNotifications', JSON.stringify(deletedIds));

            return updatedNotifications;
        });
    };

    useEffect(() => {
        getNotification();
        fetchNotificationsFromAPI(); // Initial fetch
    }, []);

    return (
        <div>
            <MobileHeader title={"Notification"} />
            {notification.length > 0 ? (
                <div className="notification-body">
                    {notification.map((e) => (
                        <NotiCard 
                            key={e.uid}
                            image={e.img_path} 
                            title={e.title} 
                            message={e.message} 
                            url={e.url} 
                            time={e.created_at} 
                            uid={e.uid}
                            onRemove={() => removeNotification(e.uid)} // Pass remove function
                        />
                    ))}
                </div>
            ) : (
                <div className="no-Notification">
                    <img src={chat} alt="" />
                    <h4>No Notifications</h4>
                    <p>We’ll let you know when there will be something to update you.</p>
                </div>
            )}
        </div>
    );
};

export default Notification;