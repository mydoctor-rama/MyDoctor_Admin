import React, { useState,useEffect } from 'react'
import * as Icons from "react-icons/fa";
import './NewCategory.css';

const DynamicFaIcon = ({ name }) => {
    const IconComponent = Icons[name];

    if (!IconComponent) { // Return a default one
        return <Icons.FaBeer />;
    }

    return <IconComponent />;
};
function CategoryForm() {
    const [selectedIcon, setSelectedIcon] = useState('FaList');
    const [isOpen, setIsOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [iconsList, setIconsList] = useState([]);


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
            <div class="wg-box">
                <form class="form-new-product form-style-1" >
                    <fieldset class="name">
                        <div class="body-title">Category name <span class="tf-color-1">*</span></div>
                        <input class="flex-grow" type="text" placeholder="Category name" name="text" tabindex="0" value="" aria-required="true" required="" />
                    </fieldset>
                    <fieldset>
                        <div class="body-title">Upload icon <span class="tf-color-1">*</span></div>
                        <div class="upload-image flex-grow">
                            <div class="item up-load">
                                <label class="uploadfile" for="myFile">
                                    <span class="icon">
                                        <i class="icon-upload-cloud"></i>
                                    </span>
                                    <span class="body-text">Drop your images here or select <span class="tf-color">click to browse</span></span>
                                    <input type="file" id="myFile" name="filename" />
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
                                                <DynamicFaIcon name={iconName} className="custom-dropdown-item-item" />
                                                <span>{iconName}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                        </div>
                    </fieldset>
                    <fieldset>
                        <div class="body-title">Category Disble/Enble<span class="tf-color-1">*</span></div>
                        {/*  Rectangular switch  */}
                        <h2></h2>
                        <p>OFF</p>
                        <label class="switch">
                            <input type="checkbox" checked />
                            <span class="slider round"></span>
                        </label>
                        <p>ON</p>
                    </fieldset>
                    <fieldset>
                        <div class="body-title">Category New Tag<span class="tf-color-1">*</span></div>
                        {/*  Rectangular switch  */}
                        <h2></h2>
                        <p>OFF</p>
                        <label class="switch">
                            <input type="checkbox" checked />
                            <span class="slider round"></span>
                        </label>
                        <p>ON</p>
                    </fieldset>
                    <div class="bot">
                        <div></div>
                        <button class="tf-button w208" type="submit">Save</button>
                    </div>
                </form>
            </div>
        </>
    )
}

export default CategoryForm