import React, { useState } from 'react';
import { FaStar } from 'react-icons/fa';
import { AiOutlineClose } from "react-icons/ai";
import './Comments.css';
import { useParams } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { config } from '../../../config';

const Comments = ({ rating = '5', comments = [], isShown = false, onClose }) => {
    const [selectedRating, setSelectedRating] = useState(0);
    const [comment, setComment] = useState("");
    const [isLoading, setIsLoading] = useState(false)
    const { id } = useParams();

    console.log(comments)

    const handleRatingClick = (ratingValue) => {
        setSelectedRating(ratingValue);
    };
    const handleSubmit = async () => {
        if (selectedRating == 0) {
            toast.error('Rate Our Store', {
                position: 'top-center',
            });
            setIsLoading(false);
            return
        } else if (comment == '') {
            toast.error('Please add a comment', {
                position: 'top-center',
            });
            setIsLoading(false);
            return
        } else {
            let user = JSON.parse(localStorage.getItem('user'))
            let commentData = {
                userId: user.uid,
                comment: comment,
                rating: selectedRating,
            }

            try {
                const response = await fetch(`${config.backEndBaseUrl}api/store/comment/add/${id}`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(commentData),
                });

                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }

                const result = await response.json();
                if (!result.status) {
                    toast.error(result.errors[0].msg, {
                        position: 'top-center',
                    });
                } else {
                    toast.success(result.message, {
                        position: 'top-center',
                    });
                    setSelectedRating(0)
                    setComment('')
                }
            } catch (error) {
                console.error('Error adding data:', error);
            } finally {
                setIsLoading(false);
            }
        }

    };

    return (
        <div className={`comment-section ${isShown ? 'show' : ''}`}>
            <ToastContainer />
            <div className="feedback-header">
                <div className='cross_con' onClick={onClose}>
                    <AiOutlineClose />
                </div>
                <div className="title-text">Your Feedback Matters.</div>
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
                    {isLoading ? 'submitting...' : 'submit'}
                </button>
            </div>

            <div className="rating-display">
                <span className="rating-score">{rating} <FaStar /></span>
                <span className="rating-comments">{comments ? comments.length : 0} Reviews ▼</span>
            </div>

            <div className="comments-list">
                {comments ? comments.map((comment, index) => (
                    <div key={index} className="comment-item">
                        <div className="comment-header">
                            <span className="commenter-name">{comment.user_name}</span>
                            <span className="comment-date">{comment.created_at}</span>
                        </div>
                        <div className="comment-rating">
                            {[...Array(comment.rating)].map((_, idx) => (
                                <FaStar key={idx} className="star-icon-comment selected user" />
                            ))}
                        </div>
                        <div className="comment-text">{comment.comment}</div>
                    </div>
                )): ''}
            </div>
        </div>
    );
};

export default Comments;
