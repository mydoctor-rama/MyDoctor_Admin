import React, { useRef, useState } from 'react';
import { FaStar } from 'react-icons/fa';
import './Comments.css';

const Comments = ({  rating = '5', comments = [], isShown = false }) => {
    const [selectedRating, setSelectedRating] = useState(0);
    const [comment, setComment] = useState("");


    const handleRatingClick = (ratingValue) => {
        setSelectedRating(ratingValue);
    };
    
    const handleSubmit = () => {
        // Handle submit logic here (e.g., send to API)
        console.log("Rating:", selectedRating);
        console.log("Comment:", comment);
    };

    return (
        <div className={`comment-section ${isShown ? 'show' : ''}`}>
            <div className="feedback-header">
                <div className="text">Your Feedback Matters.</div>
                <div className="c_stars">
                    {[...Array(5)].map((star, index) => {
                        const ratingValue = index + 1;
                        return (
                            <FaStar
                                key={index}
                                className={`star-icon-comment ${ratingValue <= selectedRating ? 'selected' : ''}`}
                                onClick={() => handleRatingClick(ratingValue)}
                            />
                        );
                    })}
                </div>
                <textarea
                    className="comment-box"
                    placeholder="Comment..."
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                ></textarea>
                <button className="submit-button" onClick={handleSubmit}>
                    Submit
                </button>
            </div>

            <div className="rating-display">
                <span className="rating-score">{rating} <FaStar /></span>
                <span className="rating-comments">{comments.length} People Comments</span>
            </div>

            <div className="comments-list">
                {comments.map((comment, index) => (
                    <div key={index} className="comment-item">
                        <div className="comment-header">
                            <span className="commenter-name">{comment.name}</span>
                            <span className="comment-date">{comment.date}</span>
                        </div>
                        <div className="comment-rating">
                            {[...Array(comment.rating)].map((_, idx) => (
                                <FaStar key={idx} className="star-icon-comment selected user" />
                            ))}
                            
                        </div>
                        <div className="comment-text">{comment.text}</div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Comments;
