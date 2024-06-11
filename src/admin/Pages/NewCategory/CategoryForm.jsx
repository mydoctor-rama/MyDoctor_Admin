import React, { useState, useEffect } from 'react';
import * as Icons from "react-icons/fa";
import './NewCategory.css';

const DynamicFaIcon = ({ name }) => {
    const IconComponent = Icons[name];
    if (!IconComponent) {
        return <Icons.FaBeer />;
    }
    return <IconComponent />;
};

function CategoryForm() {
    const [selectedIcon, setSelectedIcon] = useState('FaList');
    const [isOpen, setIsOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [iconsList, setIconsList] = useState([]);
    const [isActive, setIsActive] = useState(true);
    const [isNewTag, setIsNewTag] = useState(true);
    const [file, setFile] = useState(null);
    const [preview, setPreview] = useState(null);
    const [categoryName, setCategoryName] = useState('');

    const addCategory = async (event) => {
        event.preventDefault(); // Prevent default form submission
        try {
            const formData = new FormData();
            formData.append('file', file);
            formData.append('selectedIcon', selectedIcon);
            formData.append('categoryName', categoryName);
            formData.append('isNewTag', isNewTag);
            formData.append('isActive', isActive);

            // const response = await fetch('http://localhost:3001/upload', {
            //     method: 'POST',
            //     body: formData,
            // });

            // if (!response.ok) {
            //     throw new Error(`Error: ${response.statusText}`);
            // }

            // const result = await response.json();
            // console.log(result);

            for (let [key, value] of formData.entries()) {
                console.log(`${key}:`, value);
            }

        } catch (error) {
            console.error('Error uploading file:', error);
        }
    };

    const onCategoryNameChange = (event) => {
        setCategoryName(event.target.value);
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
        // Extract icon names from the imported icons
        const iconNames = Object.keys(Icons);
        setIconsList(iconNames);
    }, []);

    const handleSelectChange = (iconName) => {
        setSelectedIcon(iconName);
        setIsOpen(false);
    };

    const handleSearchChange = (event) => {
        setSearchTerm(event.target.value);
    };

    const filteredIconsList = iconsList.filter(iconName =>
        iconName.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <>
            <div className="wg-box">
                <form className="form-new-product form-style-1" onSubmit={addCategory}>
                    <fieldset className="name">
                        <div className="body-title">Category name <span className="tf-color-1">*</span></div>
                        <input className="flex-grow" type="text" placeholder="Category name" value={categoryName} onChange={onCategoryNameChange} />
                    </fieldset>
                    <fieldset>
                        <div className="body-title">Upload icon <span className="tf-color-1">*</span></div>
                        <div className="upload-image flex-grow">
                            <div className="item up-load">
                                <label className="uploadfile" htmlFor="myFile">
                                    <span className="icon">
                                        <i className="icon-upload-cloud"></i>
                                    </span>
                                    <span className="body-text">
                                        <span className="tf-color">click to browse</span>
                                    </span>
                                    <input type="file" id="myFile" onChange={handleFileChange} />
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
                        <div className="body-title">Select category icon</div>
                        <div className="custom-select-container">
                            <div className="custom-selected-item" onClick={() => setIsOpen(!isOpen)}>
                                <DynamicFaIcon name={selectedIcon} />
                                <span>{selectedIcon}</span>
                            </div>
                            {isOpen && (
                                <div className="custom-dropdown-menu">
                                    <input
                                        type="text"
                                        placeholder="Search..."
                                        value={searchTerm}
                                        onChange={handleSearchChange}
                                        className="custom-search-input"
                                        id="custom-search-input"
                                    />
                                    <ul className="custom-dropdown-list">
                                        {filteredIconsList.map((iconName) => (
                                            <li key={iconName} onClick={() => handleSelectChange(iconName)} className="custom-dropdown-item">
                                                <DynamicFaIcon name={iconName} className="custom-dropdown-item-icon" />
                                                <span>{iconName}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                        </div>
                    </fieldset>
                    <fieldset>
                        <div className="body-title">Category Disable/Enable<span className="tf-color-1">*</span></div>
                        <label className="switch">
                            <input type="checkbox" checked={isActive} onChange={handleIsActiveCheckboxChange} />
                            <span className="slider round"></span>
                        </label>
                    </fieldset>
                    <fieldset>
                        <div className="body-title">Category New Tag<span className="tf-color-1">*</span></div>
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

export default CategoryForm;
