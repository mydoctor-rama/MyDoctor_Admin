import React, { useState, useEffect, useRef } from 'react';
import './bannerForm.css';
// import { config } from '../../../config';
// import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import useOutsideClickListener from '../../customhook/useOutsideClickListener';


function BannerForm() {
    const [selectedType, setSelectedType] = useState('Select Banner Types');
    const [selectedSizeType, setSelectedSizeType] = useState('Select Size Types');
    const [selectedBannerPos, setselectedBannerPos] = useState('Select Banner Position');
    const [isOpen, setIsOpen] = useState(false);
    const [isOpenForSizeType, setIsOpenForSizeType] = useState(false);
    const [isOpenForBannerPos, setIsOpenForBannerPos] = useState(false);
    const [typeList, setTypesList] = useState([]);
    const [SizeTypeList, setSizeTypeList] = useState([]);
    const [BannerPosList, setBannerPosList] = useState([]);
    const [isActive, setIsActive] = useState(1);
    const [isNewTag, setIsNewTag] = useState(1);
    const [file, setFile] = useState(null);
    const [preview, setPreview] = useState(null);
    const [bannerName, setBannerTitle] = useState('');
    const fileInputRef = useRef(null);
    const TypeMenuRef = useRef(null);
    const SizeTypeMenuRef = useRef(null);
    const positionMenuRef = useRef(null);


    const addBanner = async (event) => {
        event.preventDefault(); // Prevent default form submission
    };


    const onBannerNameChange = (event) => {
        setBannerTitle(event.target.value);
    };

    const handleFileChange = (e) => {
        const selectedFile = e.target.files[0];
        setFile(selectedFile);

        if (selectedFile) {
            const fileReader = new FileReader();
            fileReader.onloadend = () => {
                setPreview(fileReader.result);
            };
            fileReader.readAsDataURL(selectedFile);
        } else {
            setPreview(null);
        }
    };

    const handleIsActiveCheckboxChange = () => {
        setIsActive(!isActive);
    };

    const handleIsNewTagCheckboxChange = () => {
        setIsNewTag(!isNewTag);
    };

    useEffect(() => {
        setTypesList(["Type One","Type Two","Type Three","Type Four",]);
        setSizeTypeList(["Size Type One","Size Type Two","Size Type Three","Size Type Four",]);
        setBannerPosList(["Top","Bottom","Left","Right",]);
    }, []);

    const handleSelectChange = (typeName) => {
        setSelectedType(typeName);
        setIsOpen(false);
    };
    const handleSelectSizeTypeChange = (typeName) => {
        setSelectedSizeType(typeName);
        setIsOpenForSizeType(false);
    };
    const handleSelectBannerPosChange = (bannerTypes) => {
        setselectedBannerPos(bannerTypes);
        setIsOpenForBannerPos(false);
    };

    // Dropdown menu close on outside click
    useOutsideClickListener(TypeMenuRef, () => {
        setIsOpen(false);
    });
    useOutsideClickListener(SizeTypeMenuRef, () => {
        setIsOpenForSizeType(false);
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
                            <div className="item up-load">
                                <label className="uploadfile" htmlFor="myFile">
                                    <span className="icon">
                                        <i className="icon-upload-cloud"></i>
                                    </span>
                                    <span className="body-text">Drop your images here or select <span className="tf-color">click to browse</span>
                                    </span>
                                    <input type="file" id="myFile" onChange={handleFileChange} ref={fileInputRef} />
                                    {preview && (
                                        <div className="image-preview">
                                            <img src={preview} alt="Image_Preview" className='prvImg' />
                                        </div>
                                    )}
                                </label>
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
                        <div className="body-title">Banner Size Type</div>
                        <div className="custom-select-container" ref={SizeTypeMenuRef}>
                            <div className="custom-selected-item" onClick={() => setIsOpenForSizeType(!isOpenForSizeType)}>
                                <span>{selectedSizeType}</span>
                            </div>
                            {isOpenForSizeType && (
                                <div className="custom-dropdown-menu">
                                    <ul className="custom-dropdown-list">
                                        {SizeTypeList.map((typeName) => (
                                            <li key={typeName} onClick={() => handleSelectSizeTypeChange(typeName)} className="custom-dropdown-item">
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
                            <div className="custom-selected-item" onClick={() => setIsOpenForBannerPos(!isOpenForBannerPos)}>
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
                    <fieldset>
                        <div className="body-title">Banner New Tag<span className="tf-color-1">*</span></div>
                        <label className="switch">
                            <input type="checkbox" checked={isNewTag} onChange={handleIsNewTagCheckboxChange} />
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
