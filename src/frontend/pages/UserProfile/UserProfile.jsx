import React, { useRef, useState, useEffect } from 'react';
import './UserProfile.css';
import './mediaQuery.css';
import MobileHeader from '../../components/MobileHeader/MobileHeader.jsx';
import image from '../../components/Assets/Images/card2.png';
import { sub_category_data } from '../../../ftdSubCatData.js';
import { IoCartOutline } from 'react-icons/io5';
import { HiArrowNarrowLeft, HiArrowNarrowRight } from 'react-icons/hi';
import SaveCard from '../../components/SaveCard/SaveCard.jsx';
import { BsFillPersonXFill } from "react-icons/bs";
import { BsCardText } from "react-icons/bs";
import { BsFillStarFill } from "react-icons/bs";
import { TiDelete } from "react-icons/ti";
import { BsShareFill } from "react-icons/bs";
import { GoPeople } from "react-icons/go";
import { GoListUnordered } from "react-icons/go";
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { Link } from 'react-router-dom';
import { Modal, Button } from 'react-bootstrap';
import { config } from '../../../config.js';
import { readFileAsBase64 } from '../../../utils/fileHandle'




const UserProfile = () => {
	const listRefHistory = useRef(null);
	const [name, setName] = useState('');
	const [phone, setPhone] = useState('');
	const [photo, setPhoto] = useState('');
	const [documents, setDocuments] = useState([]);
	const [localArea, setLocalArea] = useState('');
	const [saveStoreName, setSaveStoreName] = useState('');
	const [saveStores, setSaveStores] = useState([]);
	const [saveStoreOwnerName, setSaveStoreOwnerName] = useState('');
	const [nearBy, setNearBy] = useState('');
	const [city, setCity] = useState('');
	const [state, setState] = useState('');
	const [pincode, setPincode] = useState('');
	const [show, setShow] = useState(false);
	const [path, setPath] = useState('')
	const [gender,setGender] = useState('')

	// const [showLeftBlurryHistory, setShowLeftBlurryHistory] = useState(false);
	// const [showRightBlurryHistory, setShowRightBlurryHistory] = useState(true);

	const handleFileChange = async (e) => {
		const selectedFile = e.target.files[0];
		if (selectedFile) {
			try {
				const base64 = await readFileAsBase64(selectedFile);
				setPhoto(base64); // Store the base64 representation of the image
			} catch (error) {
				console.error('Error reading file:', error);
			}
		} else {
			setPhoto('');
		}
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
	// saved stores
	const fetchSaveStores = async () => {
		try {
			const response = await fetch(`${config.backEndBaseUrl}api/store`, {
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
				let storesName = result.data.find(data => data).name;
				let storesOwnerName = result.data.find(data => data).owner_name;
				// console.log('==',storesName);
				setSaveStoreName(storesName);
				setSaveStoreOwnerName(storesOwnerName);
				setSaveStores(result.data);
			} else {
				setSaveStoreName('');
				setSaveStoreOwnerName('');

			};
		} catch (error) {
			console.error('Fetching stores failed', error);
		}
	};

	// Handle form submission
	const handleSubmit = async (event) => {
		event.preventDefault();

		const profileData = {
			name,
			phone,
			localArea,
			city,
			state,
			pincode,
			gender
		};

		if (photo) {
			profileData.file = photo
		} else {
			profileData.path = path
		}

		try {
			const response = await fetch(`${config.backEndBaseUrl}api/user/update/details/${user_id}`, {
				method: 'PUT',
				headers: {
					'Content-Type': 'application/json',
				},
				body: JSON.stringify(profileData),
			});

			if (!response.ok) {
				throw new Error('Network response was not ok');
			}

			const result = await response.json();
			if (result.status) {
				toast.success('Profile updated successfully', {
					position: 'top-center',
				});
			}
			handleClose();
		} catch (error) {
			console.error('Error updating profile:', error);
		}
	};
	useEffect(() => {
		fetchSaveStores(0);
	}, []);
	const user_id = localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')).uid : '';

	const fetchUser = async (user_id) => {
		try {
			const response = await fetch(`${config.backEndBaseUrl}api/user/${user_id}`, {
				method: 'GET',
				headers: {
					'Content-Type': 'application/json',
				},
			});

			if (!response.ok) {
				throw new Error('Network response was not ok');
			}

			const result = await response.json();
			if (result.status) {
				let user = result.data
				setName(user.user_name)
				setPhone(user.phone)
				setLocalArea(user.address.area)
				setCity(user.address.city)
				setState(user.address.state)
				setPincode(user.address.pin)
				setPath(user.profile_image)
				setGender(user.gender)
			}
		} catch (error) {
			console.error('Error:', error);
		}
	}

	useEffect(() => {
		fetchUser(user_id)
	}, [user_id])


	// const handleFileChange = (event) => {
	//     const files = Array.from(event.target.files);
	//     setDocuments(files);
	// };

	// const handleRemoveFile = (fileName) => {
	//     setDocuments(documents.filter(file => file.name !== fileName));
	// };

	// query form modal
	const handleClose = () => setShow(false);
	const handleShow = () => setShow(true);


	return (
		<div className='profile'>
			<MobileHeader title={'Profile'} />

			<div className='body-profile'>
				<div className='profile-card'>
					<div className='details'>
						<p className='pf-detail'>Name = {name}</p>
						<p className='pf-detail'>Phone = {phone}</p>
						<p className='pf-detail'>Address = {localArea}, {city}, {state} pin: {pincode}</p>
					</div>
					<div>
						<div className='profile-pic'>
							<img src={path != '' ? `${config.backEndBaseUrl}${path}` : image} alt='' />
						</div>
					</div>
					<button onClick={handleShow} className='pf-edit-btn'>Edit Profile</button>
				</div>
				{/* Modal */}
				<Modal show={show} onHide={handleClose} centered>
					<Modal.Header closeButton>
						<Modal.Title className="modal-title-custom">Profile Update</Modal.Title>
					</Modal.Header>
					<Modal.Body>
						<form>
							<input value={name} className='input-area-custom' type="text" placeholder='Enter your name' onChange={(e) => setName(e.target.value)} />
							<input value={phone} className='input-area-custom' type="number" placeholder='Enter your phone no.' readOnly onChange={(e) => setPhone(e.target.value)} />
							<input className='input-area-custom' type="file" accept="image/*" onChange={handleFileChange} />
							<input value={localArea} className='input-area-custom' name="" id="area" placeholder='Enter local area' onChange={(e) => setLocalArea(e.target.value)} />
							<input value={city} className='input-area-custom' name="" id="city" placeholder='Enter your city' onChange={(e) => setCity(e.target.value)} />
							<input value={state} className='input-area-custom' name="" id="state" placeholder='Enter your state' onChange={(e) => setState(e.target.value)} />
							<input value={pincode} className='input-area-custom' name="" id="pincode" type="number" placeholder='Enter area pin code' onChange={(e) => setPincode(e.target.value)} />

							<div className='gender-container'>
								<label>
									<input type="radio" value="male" checked={gender === 'male'} onChange={(e) => setGender(e.target.value)} />
									Male
								</label>
								<label>
									<input type="radio" value="female" checked={gender === 'female'} onChange={(e) => setGender(e.target.value)} />
									Female
								</label>
							</div>
						</form>
					</Modal.Body>
					<Modal.Footer>
						<Button className='pf-edit-btn-modal' onClick={handleSubmit}>Save</Button>
					</Modal.Footer>
				</Modal>
				{/* modal end */}

				{
					saveStores.length && (<SaveCard storeData={saveStores} title={'Save'} name={`${saveStoreName}`} details={`${saveStoreOwnerName}`} />)
				}

				<div className='search-history'>
					<div className='title'>
						<p className='product-tit'>Product Save (5)</p>
						{/* <p className='see-more'>
							see more <span>{'>'}</span>
						</p> */}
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


				<Link to={'/order/history'}>
					<div className='my-order-history list-profile'>
						<IoCartOutline className='icon' />
						<p>
							My Order History {'>>'}
						</p>
					</div>
				</Link>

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
