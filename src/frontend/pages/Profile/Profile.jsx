import React, { useRef, useState, useEffect } from 'react';
import './Profile.css';
import './mediaQuery.css';
import MobileHeader from '../../components/MobileHeader/MobileHeader';
import image from '../../components/Assets/Images/card2.png';
import { sub_category_data } from '../../../ftdSubCatData.js';
import { IoCartOutline } from 'react-icons/io5';
import { useNavigate } from 'react-router-dom';
import { HiArrowNarrowLeft, HiArrowNarrowRight } from 'react-icons/hi';
import SaveCard from '../../components/SaveCard/SaveCard.jsx';

const Profile = () => {
  const listRefHistory = useRef(null);

  const [showLeftBlurryHistory, setShowLeftBlurryHistory] = useState(false);
  const [showRightBlurryHistory, setShowRightBlurryHistory] = useState(true);

  const navigate = useNavigate();
  const goTo = (location) => {
    navigate(location);
  };

  // slider's bottom nav buttons and side blurry effect for desktop
  useEffect(() => {
    const handleScroll = (ref, setShowLeftBlurry, setShowRightBlurry) => {
      if (ref.current) {
        const { scrollLeft, scrollWidth, clientWidth } = ref.current;
        setShowLeftBlurry(scrollLeft > 0);
        setShowRightBlurry(scrollLeft + clientWidth < scrollWidth);
      }
    };

    const handleScrollHistory = () => handleScroll(listRefHistory, setShowLeftBlurryHistory, setShowRightBlurryHistory);

    const historyRefCurrent = listRefHistory.current;

    if (historyRefCurrent) {
      historyRefCurrent.addEventListener('scroll', handleScrollHistory);
    }

    handleScrollHistory();

    return () => {
      if (historyRefCurrent) {
        historyRefCurrent.removeEventListener('scroll', handleScrollHistory);
      }
    };
  }, []);

  const handleScrollHistory = (direction) => {
    if (direction === 'left') {
      listRefHistory.current.scrollBy({ left: -300, behavior: 'smooth' });
    } else {
      listRefHistory.current.scrollBy({ left: 300, behavior: 'smooth' });
    }
  };
  // ______



  return (
    <div className='profile'>
      <MobileHeader title={'Profile'} />

      <div className='body-profile'>
        <div className='profile-card'>
          <div className='detail'>
            <p>Name = Adilabad</p>
            <p>Phone = 12234124</p>
            <p>Address = Hyderabad</p>
          </div>
          <div className='profile-pic'>
            <img src={image} alt='' />
          </div>
        </div>

        <div className='search-history'>
          <div className='title'>
            <p>Search History</p>
            <p className='see-more'>
              see more <span>{'>'}</span>
            </p>
          </div>
          <div className='search-list' ref={listRefHistory}>
            {showLeftBlurryHistory && <span className='left-side-blurry'></span>}
            {showRightBlurryHistory && <span className='right-side-blurry'></span>}
            {sub_category_data.map((e) => (
              <div className='searched-box' key={e.id}>
                <img src={image} alt='' />
                <p>Product Name</p>
              </div>
            ))}
          </div>
          <div className='navigation-buttons'>
            <button className='button' onClick={() => handleScrollHistory('left')}>
              <HiArrowNarrowLeft />
            </button>
            <button className='button' onClick={() => handleScrollHistory('right')}>
              <HiArrowNarrowRight />
            </button>
          </div>
        </div>

        <SaveCard name={'Store Name'} details={'Other Detail'} />

        <div onClick={() => goTo('/order-history')} className='my-order-history list-profile'>
          <IoCartOutline className='icon' />
          <h4>
            My Order History {'>>'}
          </h4>
        </div>
        <div className='list-profile-wrapper'>
          <div className='list-profile'>
            <IoCartOutline className='icon' />
            <h4>
              List My Business {'>>'}
            </h4>
          </div>
          <div className='list-profile'>
            <IoCartOutline className='icon' />
            <h4>
              Customer Service {'>>'}
            </h4>
          </div>
          <div className='list-profile'>
            <IoCartOutline className='icon' />
            <h4>
              Share the App {'>>'}
            </h4>
          </div>
          <div className='list-profile'>
            <IoCartOutline className='icon' />
            <h4>
              Rate Us {'>>'}
            </h4>
          </div>
          <div className='list-profile'>
            <IoCartOutline className='icon' />
            <h4>
              About Us {'>>'}
            </h4>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
