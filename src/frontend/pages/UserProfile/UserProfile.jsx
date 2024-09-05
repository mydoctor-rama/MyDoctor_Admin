import React, { useRef, useState, useEffect } from 'react';
import './UserProfile.css';
import './mediaQuery.css';
import MobileHeader from '../../components/MobileHeader/MobileHeader.jsx';
import image from '../../components/Assets/Images/card2.png';
import { sub_category_data } from '../../../ftdSubCatData.js';
import { IoCartOutline } from 'react-icons/io5';
import { useNavigate } from 'react-router-dom';
import { HiArrowNarrowLeft, HiArrowNarrowRight } from 'react-icons/hi';
import SaveCard from '../../components/SaveCard/SaveCard.jsx';
import { BsFillPersonXFill } from "react-icons/bs";
import { BsCardText } from "react-icons/bs";
import { BsFillStarFill } from "react-icons/bs";
import { BsShareFill } from "react-icons/bs";
import { GoPeople } from "react-icons/go";
import { GoListUnordered } from "react-icons/go";


const UserProfile = () => {
	const listRefHistory = useRef(null);

	// const [showLeftBlurryHistory, setShowLeftBlurryHistory] = useState(false);
	// const [showRightBlurryHistory, setShowRightBlurryHistory] = useState(true);

	const navigate = useNavigate();
	const goTo = (location) => {
		navigate(location);
	};

	const handleLogout = () => {
		localStorage.removeItem('userAuthToken')
		localStorage.removeItem('user')
		window.location.href = '/';
	}

	// slider's bottom nav buttons and side blurry effect for desktop
	// useEffect(() => {
	//   const handleScroll = (ref, setShowLeftBlurry, setShowRightBlurry) => {
	//     if (ref.current) {
	//       const { scrollLeft, scrollWidth, clientWidth } = ref.current;
	//       setShowLeftBlurry(scrollLeft > 0);
	//       setShowRightBlurry(scrollLeft + clientWidth < scrollWidth);
	//     }
	//   };

	//   const handleScrollHistory = () => handleScroll(listRefHistory, setShowLeftBlurryHistory, setShowRightBlurryHistory);

	//   const historyRefCurrent = listRefHistory.current;

	//   if (historyRefCurrent) {
	//     historyRefCurrent.addEventListener('scroll', handleScrollHistory);
	//   }

	//   handleScrollHistory();

	//   return () => {
	//     if (historyRefCurrent) {
	//       historyRefCurrent.removeEventListener('scroll', handleScrollHistory);
	//     }
	//   };
	// }, []);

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
					<div className='details'>
						<p className='pf-detail'>Name = Adilabad</p>
						<p className='pf-detail'>Phone = 12234124</p>
						<p className='pf-detail'>Address = Hyderabad</p>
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
						{/* {showLeftBlurryHistory && <span className='left-side-blurry'></span>}
            {showRightBlurryHistory && <span className='right-side-blurry'></span>} */}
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
					<p>
						My Order History {'>>'}
					</p>
				</div>
				<div className='list-profile-wrapper'>
					<div className='list-profile  list-profile-shadow'>
						<GoListUnordered className='icon' />
						<p>
							List My Business {'>>'}
						</p>
					</div>
					<div className='list-profile list-profile-shadow'>
						<GoPeople className='icon' />
						<p>
							Customer Service {'>>'}
						</p>
					</div>
					<div className='list-profile list-profile-shadow'>
						<BsShareFill className='icon' />
						<p>
							Share the App {'>>'}
						</p>
					</div>
					<div className='list-profile list-profile-shadow'>
						<BsFillStarFill className='icon' />
						<p>
							Rate Us {'>>'}
						</p>
					</div>
					<div className='list-profile list-profile-shadow'>
						<BsCardText className='icon' />
						<p>
							About Us {'>>'}
						</p>
					</div>
					<div className='list-profile list-profile-shadow' onClick={() => handleLogout()}>
						{/* <IoCartOutline className='icon' /> */}
						<BsFillPersonXFill className='icon' />

						<p>
							Logout
						</p>
					</div>
				</div>
			</div>
		</div>
	);
};

export default UserProfile;
