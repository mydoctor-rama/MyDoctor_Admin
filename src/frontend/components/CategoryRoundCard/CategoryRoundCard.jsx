import React from 'react'
import './CategoryRoundCard.css';
import './mediaQuery.css';


function CategoryRoundCard({ image, name, tag }) {
  return (
      <>
          <div className="category">
                <div className="img-wrapper">
                    {tag && <span className='tag-text'>{tag}</span>}
                    <img src={image} alt={image} className="category-icon" />
                </div>
                <span className="category-label">{name}</span>
            </div>
    </>
  )
}

export default CategoryRoundCard