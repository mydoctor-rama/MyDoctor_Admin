import React, { useEffect, useState } from 'react';
import MobileHeader from '../../components/MobileHeader/MobileHeader';
import chat from '../../components/Assets/Images/Chat.png';
import NotiCard from './NotiCard/NotiCard.jsx';
import './notification.css';
import './mediaQuery.css';
import { config } from '../../../config.js';

const Notification = () => {
    const [notification, setNotification] = useState([]);

    // Fetch notifications and filter out deleted ones
    const getNotification = () => {
        const deletedIds = JSON.parse(localStorage.getItem('deletedNotifications')) || [];
        const storedNotifications = JSON.parse(localStorage.getItem('notifications')) || [];

        const filteredNotifications = storedNotifications.filter(noti => !deletedIds.includes(noti.uid));
        setNotification(filteredNotifications);
    };

    // Fetch notifications from API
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
                // Store notifications in local storage and fetch them
                localStorage.setItem('notifications', JSON.stringify(result.data));
                getNotification(); // Refresh notifications after API fetch
            }
        } catch (error) {
            console.error('Fetching notifications failed', error);
        }
    };

    // Remove notification and update state and localStorage
    const removeNotification = (uid) => {
        setNotification((prevNotifications) => {
            const updatedNotifications = prevNotifications.filter(notification => notification.uid !== uid);

            localStorage.setItem('notifications', JSON.stringify(updatedNotifications));

            const deletedIds = JSON.parse(localStorage.getItem('deletedNotifications')) || [];
            deletedIds.push(uid);
            localStorage.setItem('deletedNotifications', JSON.stringify(deletedIds));

            return updatedNotifications;
        });
    };

    // Initialize data fetching on component mount
    useEffect(() => {
        getNotification();
        fetchNotificationsFromAPI(); // Fetch data initially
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
                            onRemove={() => removeNotification(e.uid)} // Pass remove function to NotiCard
                        />
                    ))}
                </div>
            ) : (
                <div className="no-Notification">
                    <img src={chat} alt="No notifications" />
                    <h4>No Notifications</h4>
                    <p>We’ll let you know when there will be something to update you.</p>
                </div>
            )}
        </div>
    );
};

export default Notification;
