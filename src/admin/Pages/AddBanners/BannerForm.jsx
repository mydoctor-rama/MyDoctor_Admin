import React, { useState, useEffect, useRef } from 'react';
import './bannerForm.css';
// import { config } from '../../../config';
// import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import useOutsideClickListener from '../../customhook/useOutsideClickListener';
import ImageUploading from "react-images-uploading";
import { config } from '../../../config';

function BannerForm() {
    const [selectedType, setSelectedType] = useState('Select Banner Types');
    const [selectedBannerPos, setselectedBannerPos] = useState('Select Banner Position');
    const [isOpen, setIsOpen] = useState(false);
    const [isOpenForBannerPos, setIsOpenForBannerPos] = useState(false);
    const [typeList, setTypesList] = useState([]);
    const [BannerPosList, setBannerPosList] = useState([]);
    const [isActive, setIsActive] = useState(1);
    const [bannerName, setBannerTitle] = useState('');
    const TypeMenuRef = useRef(null);
    const positionMenuRef = useRef(null);
    const [images, setImages] = React.useState([]);

    const maxNumber = 69;
    const onChange = (imageList, addUpdateIndex) => {
        // data for submit
        console.log(imageList, addUpdateIndex);
        setImages(imageList);
    };


    const addBanner = async (event) => {
        event.preventDefault(); // Prevent default form submission
    
        const formData = new FormData();
        formData.append('title', bannerName);
        formData.append('type', selectedType);
        formData.append('position', selectedBannerPos);
        formData.append('isActive', isActive);
    
        images.forEach((image, index) => {
            formData.append(`image${index}`, image.file);
        });
    
        try {
            const response = await fetch(`${config.backEndBaseUrl}api/banner/add`, {
                method: 'POST',
                body: formData
            });
    
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
    
            const result = await response.json();
            console.log(result);
            // Optionally, show a success message or handle the result as needed
        } catch (error) {
            console.error('Error uploading banner:', error);
            // Optionally, show an error message or handle the error as needed
        }
    };

    const onBannerNameChange = (event) => {
        setBannerTitle(event.target.value);
    };


    const handleIsActiveCheckboxChange = () => {
        setIsActive(!isActive);
    };


    useEffect(() => {
        setTypesList(["cover", "card", "carousel", "slider",]);
        setBannerPosList(["Home"]);
    }, []);

    const handleSelectChange = (typeName) => {
        setSelectedType(typeName);
        setIsOpen(false);
    };
    const handleSelectBannerPosChange = (bannerTypes) => {
        setselectedBannerPos(bannerTypes);
        setIsOpenForBannerPos(false);
    };

    // Dropdown menu close on outside click
    useOutsideClickListener(TypeMenuRef, () => {
        setIsOpen(false);
    });

    useOutsideClickListener(positionMenuRef, () => {
        setIsOpenForBannerPos(false);
    });

    return (
        <>
            {/* <ToastContainer /> */}
            <div className="wg-box">
                <form className="form-new-product form-style-1" onSubmit={addBanner}>
                    <fieldset className="name">
                        <div className="body-title">Banner Title<span className="tf-color-1">*</span></div>
                        <input className="flex-grow" type="text" placeholder="Banner Title" value={bannerName} onChange={onBannerNameChange} />
                    </fieldset>
                    <fieldset>
                        <div className="body-title">Banner Image<span className="tf-color-1">*</span></div>
                        <div className="upload-image flex-grow">
                            <div className="App">
                                <ImageUploading
                                    multiple
                                    value={images}
                                    onChange={onChange}
                                    maxNumber={maxNumber}
                                    dataURLKey="data_url"
                                    acceptType={["jpg"]}
                                >
                                    {({
                                        imageList,
                                        onImageUpload,
                                        onImageRemoveAll,
                                        onImageUpdate,
                                        onImageRemove,
                                        isDragging,
                                        dragProps
                                    }) => (
                                        // write your building UI
                                        <div className="upload__image-wrapper">
                                            <button
                                                style={isDragging ? { color: "red" } : null}
                                                onClick={onImageUpload}
                                                {...dragProps}
                                                className='btn btn-lg btn-success p-4 m-4'
                                            >
                                               Select banners
                                            </button>
                                            &nbsp;
                                            <button
                                                style={imageList.length == 0 ? { display: 'none' } : {}}
                                                className='btn btn-lg btn-danger p-4 m-2'
                                                onClick={onImageRemoveAll}>
                                                Remove all images
                                            </button>
                                            <div className='prv_img  m-2'>
                                                {imageList.map((image, index) => (
                                                    <div key={index} className="image-item">
                                                        <img src={image.data_url} alt="" width="100" />
                                                        <div className="image-item__btn-wrapper">
                                                            <button
                                                                className='btn btn-lg btn-warning p-2 m-1'
                                                                onClick={() => onImageUpdate(index)}>Update</button>
                                                            <button
                                                                className='btn btn-lg btn-danger p-2 m-1'
                                                                onClick={() => onImageRemove(index)}>Remove</button>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </ImageUploading>
                            </div>
                        </div>
                    </fieldset>
                    <fieldset className="custom-category">
                        <div className="body-title">Banner Type</div>
                        <div className="custom-select-container" ref={TypeMenuRef}>
                            <div className="custom-selected-item" onClick={() => setIsOpen(!isOpen)}>
                                <span>{selectedType}</span>
                            </div>
                            {isOpen && (
                                <div className="custom-dropdown-menu">
                                    <ul className="custom-dropdown-list">
                                        {typeList.map((typeName) => (
                                            <li key={typeName} onClick={() => handleSelectChange(typeName)} className="custom-dropdown-item">
                                                <span>{typeName}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                        </div>
                    </fieldset>
                    <fieldset className="custom-category">
                        <div className="body-title">Banner Position</div>
                        <div className="custom-select-container" ref={positionMenuRef}>
                            <div className="custom-selected-item" onClick={() => setIsOpenForBannerPos(!isOpen)}>
                                <span>{selectedBannerPos}</span>
                            </div>
                            {isOpenForBannerPos && (
                                <div className="custom-dropdown-menu">
                                    <ul className="custom-dropdown-list">
                                        {BannerPosList.map((PosType) => (
                                            <li key={PosType} onClick={() => handleSelectBannerPosChange(PosType)} className="custom-dropdown-item">
                                                <span>{PosType}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                        </div>
                    </fieldset>
                    <fieldset>
                        <div className="body-title">Banner Disable/Enable<span className="tf-color-1">*</span></div>
                        <label className="switch">
                            <input type="checkbox" checked={isActive} onChange={handleIsActiveCheckboxChange} />
                            <span className="slider round"></span>
                        </label>
                    </fieldset>
                    <div className="bot">
                        <div></div>
                        <button type="submit" className="tf-button w208 h10">Save</button>
                    </div>
                </form>
            </div>
        </>
    );
}

export default BannerForm;
