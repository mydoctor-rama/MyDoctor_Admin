import React, { useState, useEffect } from 'react';
import '../InputArea/InputArea.css';
import Select from 'react-select';
import { config } from '../../../../config';

const InputArea = ({ tab }) => {
	const [dataAll, setDataAll] = useState({
		image: "",
		title: "",
		message: "",
		url: "",
		user_name: []
	});

	const handleSelectChange = (selectedOptions) => {
		const selectedUsers = selectedOptions.map(option => option.value);
		setDataAll((prevState) => ({
			...prevState,
			user_name: selectedUsers
		}));
	};

	const [usernames, setUsernames] = useState([]);

	const getUserNames = async () => {
		try {
			const response = await fetch(`${config.backEndBaseUrl}/users`);
			const data = await response.json();
			const formattedUsernames = data.username.map(user => ({
				value: user,
				label: user
			}));
			setUsernames(formattedUsernames);
		} catch (error) {
			console.error('Error fetching usernames:', error);
		}
	};

	useEffect(() => {
		dataAllType();
	}, [tab]);

	useEffect(() => {
		getUserNames();
	}, []);

	const titleName = () => {
		if (tab === "all") {
			return "SEND PUSH NOTIFICATION & ALERT TO ALL USERS";
		} else if (tab === "users") {
			return "SEND PUSH NOTIFICATION & ALERT TO SELECTED USERS";
		} else {
			return "SEND PUSH NOTIFICATION TO NON REGISTERED APP USERS";
		}
	};

	const dataAllType = () => {
		setDataAll((prevState) => ({
			...prevState,
			user_name: []
		}));
	};

	const [selectedFile, setSelectedFile] = useState(null);

	const handleFileChange = (event) => {
		setSelectedFile(event.target.files[0]);
	};

	const handleUpload = async () => {
		if (!selectedFile) {
			alert("Please select a file first!");
			return null;
		}

		const formData = new FormData();
		formData.append("image", selectedFile);

		try {
			const response = await fetch(`${config.backEndBaseUrl}api/upload-image`, {
				method: 'POST',
				body: formData,
			});

			if (response.ok) {
				const data = await response.json();
				setDataAll((prevState) => ({
					...prevState,
					image: data.fileUrl
				}));
				return data.fileUrl;
			} else {
				alert('Failed to upload file.');
				return null;
			}
		} catch (error) {
			console.error('Error uploading file:', error);
			alert('Error uploading file.');
			return null;
		}
	};

	const handleChange = (e) => {
		const { name, value } = e.target;
		setDataAll((prevState) => ({
			...prevState,
			[name]: value
		}));
	};

	const uploadData = async (e) => {
		e.preventDefault();

		const uploadedImageUrl = await handleUpload();
		if (!uploadedImageUrl) return;

		const payload = {
			...dataAll,
			image: uploadedImageUrl
		};

		try {

			const response = await fetch(`${config.backEndBaseUrl}api/promotions/notification`, {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
				},
				body: JSON.stringify(payload),
			});

			if (response.ok) {
				alert('Notification sent successfully.');
			} else {
				alert('Failed to send notification.');
			}
		} catch (error) {
			console.error('Error sending notification:', error);
			alert('Error sending notification.');
		}
	};

	const userOptions = usernames;

	return (
		<div className='input-area'>
			<div className="title">
				<h5>{titleName()}</h5>
			</div>
			<form onSubmit={uploadData}>
				<div className='single-input'>
					<label htmlFor="imageInput" className='tags'>Notification Image:</label>
					<label id='image-label' htmlFor="imageInput">
						<h5>{selectedFile ? selectedFile.name : 'Drop Files to Upload'}</h5>
					</label>
					<input type="file" id="imageInput" hidden onChange={handleFileChange} />
				</div>

				{tab === "users" && (
					<div className='single-input'>
						<label htmlFor="user_name">Select Users:<span>*</span></label>
						<Select
							isMulti
							name="user_name"
							options={userOptions}
							className="basic-multi-select"
							classNamePrefix="select"
							onChange={handleSelectChange}
						/>
					</div>
				)}

				<div className='single-input'>
					<label htmlFor="title" className='tags'>Notification Title:<span>*</span></label>
					<input name="title" onChange={handleChange} type="text" id="title" placeholder="Notification Title" />
				</div>
				<div className='single-input'>
					<label htmlFor="message" className='tags'>Message:<span>*</span></label>
					<input name="message" onChange={handleChange} type="text" id="message" placeholder="Notification Message" required />
				</div>
				<div className='single-input'>
					<label htmlFor="url" className='tags'>URL:</label>
					<input name="url" onChange={handleChange} type="text" id="url" placeholder="This Link will be Clicked when Clicked" />
				</div>
				<div className='noti_btn_wrapper'>
					<button type="submit">Submit</button>
				</div>
			</form>
		</div>
	);
};

export default InputArea;
