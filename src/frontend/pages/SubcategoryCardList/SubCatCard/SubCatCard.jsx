import React from 'react';
import './SubCatCard.css';
import './mediaQuery.css';
import { Link } from 'react-router-dom';
import { config } from '../../../../config';
import { leadsAdd } from '../../../../utils/apiCall'; // Import leadsAdd function

const SubCatCard = ({ category }) => {
    const user_id = localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')).uid : '';

    const handleCardClick = async () => {
        try {
            const result = await leadsAdd(user_id, category.uid, 'sub-category'); // Assuming category.uid is the item_id
            console.log('Lead added:', result);
        } catch (error) {
            console.error('Error adding lead:', error);
        }
    };

    return (
        <Link to={`/stores/view/${category.uid}`} className='Sub-Cat-Card' onClick={handleCardClick}>
            <img
                src={category.cover_img_path ? config.backEndBaseUrl + category.cover_img_path : config.backEndBaseUrl + config.placeHolderImage}
                alt=""
            />
            <div className="detail">
                <p className="title">{category.name} ({category.store_count})</p>
                {
                    category.new_tag == 1 ? <p className='new-tag'>{category.new_tag_text}</p> : ''
                }
            </div>
        </Link>
    );
}

export default SubCatCard;