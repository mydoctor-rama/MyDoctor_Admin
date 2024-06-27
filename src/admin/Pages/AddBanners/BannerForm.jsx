import React, { useState, useEffect, useRef } from 'react';
import './bannerForm.css';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import useOutsideClickListener from '../../customhook/useOutsideClickListener';
import ImageUploading from "react-images-uploading";
import { config } from '../../../config';
import { readFileAsBase64 } from '../../../utils/fileHandle'


function BannerForm() {
    const [selectedType, setSelectedType] = useState('Select Banner Types');
    const [selectedBannerPos, setselectedBannerPos] = useState('Select Banner Position');
    const [isOpen, setIsOpen] = useState(false);
    const [isOpenForBannerPos, setIsOpenForBannerPos] = useState(false);
    const [typeList, setTypesList] = useState([]);
    const [BannerPosList, setBannerPosList] = useState([]);
    const [isActive, setIsActive] = useState(0);
    const [bannerName, setBannerTitle] = useState('');
    const TypeMenuRef = useRef(null);
    const positionMenuRef = useRef(null);
    const [images, setImages] = React.useState([]);

    const maxNumber = 69;
    const onChange = (imageList, addUpdateIndex) => {
        // data for submit
        // console.log(imageList, addUpdateIndex);
        setImages(imageList);
    };

    const resetForm = () => {
        setSelectedType('Select Banner Types')
        setselectedBannerPos('Select Banner Position')
        setIsActive(0)
        setBannerTitle('')
        setImages([])
    }


    const addBanner = async (event) => {
        event.preventDefault(); // Prevent default form submission
        if (bannerName == '') {
            toast.error('please add a banner title', {
                position: 'top-center',
            });
        } else if (selectedType == 'Select Banner Types') {
            toast.error('please Select a banner Type', {
                position: 'top-center',
            });
        } else if (selectedBannerPos == 'Select Banner Position') {
            toast.error('please Select a banner Position', {
                position: 'top-center',
            });
        } else if (images.length == 0) {
            toast.error('please Select banner image', {
                position: 'top-center',
            });
        } else {
            let img_arr = []
            await Promise.all(images.map(async (img, index) => {
                const base64String = await readFileAsBase64(img.file);
                img_arr[index] = base64String;
            }));
            const bannerData = {
                title: bannerName,
                type: selectedType,
                position: selectedBannerPos,
                isActive: isActive ? 1 : 0,
                img_arr: img_arr
            };
            try {
                const response = await fetch(`${config.backEndBaseUrl}api/banner/add`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(bannerData)
                });

                if (!response.ok) {
                    throw new Error('Network response was not ok');
                }

                const result = await response.json();
                if (result.status) {
                    toast.success(result.message, {
                        position: 'top-center',
                    });
                    resetForm();
                } else {
                    toast.error('Error uploading banner:', {
                        position: 'top-center',
                    });
                }
            } catch (error) {
                console.error('Error uploading banner:', error);
                toast.error('Internal server error', {
                    position: 'top-center',
                });
            }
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
        setBannerPosList(["home"]);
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
            <ToastContainer />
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
                                                type='button'
                                                style={isDragging ? { color: "red" } : null}
                                                onClick={onImageUpload}
                                                {...dragProps}
                                                className='btn btn-lg btn-success p-4 m-4'
                                            >
                                                Select banners
                                            </button>
                                            &nbsp;
                                            <button
                                                type='button'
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
                                                                type='button'
                                                                className='btn btn-lg btn-warning p-2 m-1'
                                                                onClick={() => onImageUpdate(index)}>Update</button>
                                                            <button
                                                                type='button'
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
