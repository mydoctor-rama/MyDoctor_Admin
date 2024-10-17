import React from 'react';
import './NotiCard.css';
import { config } from '../../../../config';
import { Link } from 'react-router-dom';

const NotiCard = ({ image, title, time, url, message, uid, onRemove }) => {
	const calculateTimeAgo = (dateString) => {
		const today = new Date();
		const targetDate = new Date(dateString);
		const oneDay = 24 * 60 * 60 * 1000; // Milliseconds in a day
		const oneHour = 60 * 60 * 1000; // Milliseconds in an hour

		// Calculate the difference in milliseconds
		const diffMilliseconds = today - targetDate;

		// Calculate days and hours
		const diffDays = Math.floor(diffMilliseconds / oneDay);
		const diffHours = Math.floor((diffMilliseconds % oneDay) / oneHour);

		if (diffDays === 0) {
			return `${diffHours} hour${diffHours !== 1 ? 's' : ''} ago`; // Return hours if today
		} else {
			return `${diffDays} day${diffDays !== 1 ? 's' : ''} ago`; // Return days otherwise
		}
	};

	// Use the provided time for calculation
	const timeAgo = calculateTimeAgo(time);

	return (
		<>
			<Link className='noti-card' to={url}>
				<div className="rows">
					<img src={config.backEndBaseUrl + image} alt="" />
				</div>
				<div className="text rows">
					<h4>{title}</h4>
					<p>{message}</p>
				</div>
				<div className="rows">
					<p className='time'>{timeAgo}</p> {/* Display time ago */}
					{/* Add remove button */}
					<button 
						onClick={(e) => { 
							e.preventDefault(); // Prevent default behavior of Link
							e.stopPropagation(); // Stop event from bubbling up
							onRemove(); 
						}} 
						className="remove-button"
					>
						Remove
					</button>
				</div>
			</Link>
		</>
	);
};

export default NotiCard;