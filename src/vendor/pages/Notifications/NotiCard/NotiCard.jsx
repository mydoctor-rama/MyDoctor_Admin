import React from 'react'
import './NotiCard.css'

const NotiCard = ({image, title, time}) => {
  return (
    <div className='noti-card'>
        <div className="rows">
            <img src={image} alt="" />
        </div>
        <div className="text rows">
            <h4>{title}</h4>
            {/* <p>Subtitle {title }</p> */}
            <p>Subtitle {`Lorem ipsum dolor sit amet, consectetur adipisicing elit. Voluptas` }</p>
        </div>
        <div className="rows"><p className='time'>{time} days ago</p></div>
    </div>
  )
}

export default NotiCard