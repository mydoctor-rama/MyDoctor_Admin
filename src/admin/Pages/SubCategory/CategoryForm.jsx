import React, { useEffect, useState } from 'react';
import * as Icons from "react-icons/fa";
import './CategoryForm.css';


// Dynamic react-icons component
const DynamicFaIcon = ({ name }) => {
    const allFaIcons = Icons[name];
    if (!allFaIcons) {
        return <Icons.FaBeer />;
    }
    return <allFaIcons/>
};

function CategoryForm() {
    const [SubCategoryName, setSubCategoryName] = useState('');
    const [searchCategories, setSearchCategories] = useState('');
    const [selectedCategories, setSelectedCategories] = useState('Categories');
    const [CategoriesList, setCategoriesList] = useState([]);
    const [isOpenCategoriesList, setIsOpenCategoriesList] = useState(false);
    const [file, setFile] = useState(null);
    const [preview, setPreview] = useState(null);
    const [selectedIcon, setSelectedIcon] = useState('FaList');
    const [isOpen, setIsOpen] = useState(false);
    const [searchIcons, setSearchIcons] = useState('');
    const [iconsList, setIconsList] = useState([]);
    const [previewIcon, setPreviewIcon] = useState(null);
    const [IconFile, setIconFile] = useState(null);
    const [isActive, setIsActive] = useState(true);
    const [isNewTag, setIsNewTag] = useState(true);





    const addSubCategory = async (event) => {
        event.preventDefault(); // Prevent default form submission
        try {
            const formData = new FormData();
            formData.append('file', file);
            formData.append('IconFile', IconFile);
            formData.append('selectedIcon', selectedIcon);
            formData.append('SubCategoryName', SubCategoryName);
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

    // Sub category name
    const HandleSubCategoryName = (event) => {
        setSubCategoryName(event.target.value)
    };

    // upload cover img
    const handleFileUpload = (event) => {
        const selectedFile = event.target.files[0];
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

    // upload icon
    const handleIconUpload = (event) => {
        const selectedIcon = event.target.files[0];
        setIconFile(selectedIcon);

        if (selectedIcon) {
            const fileReader = new FileReader();
            fileReader.onloadend = () => {
                setPreviewIcon(fileReader.result);
            };
            fileReader.readAsDataURL(selectedIcon);
        } else {
            setPreviewIcon(null);
        }
    };
   
    useEffect(() => {
        // Extract icon names from the imported icons
        const iconNames = Object.keys(Icons);
        setIconsList(iconNames);

        setCategoriesList(['Category one', 'Category two', 'Category three', 'Category', 'Category']);
    }, []);

    // choose category name
    const handleSearchCategories = (event) => {
        setSearchCategories(event.target.value)
    };

    const filteredCategoriesList = CategoriesList.filter(itemName => itemName.toLowerCase().includes(searchCategories.toLowerCase()));

    const handlefilteredCategoriesList = (itemName) => {
        setSelectedCategories(itemName);
        setIsOpenCategoriesList(false);
    };

    // Select category icon
    const handleSearchIcons = (event) => {
        setSearchIcons(event.target.value)
    }
    const filteredIconsList = iconsList.filter(itemName => itemName.toLowerCase().includes(searchIcons.toLowerCase()));

    const handleSelectChange = (itemName) => {
        setSelectedIcon(itemName);
        setIsOpen(false);
    };

    // toggle buttons
    const handleIsActiveCheckboxChange = () => {
        setIsActive(!isActive);
    };

    const handleIsNewTagCheckboxChange = () => {
        setIsNewTag(!isNewTag);
    };
    
    return (
        <>
            <div className="wg-box">
                <form className="form-new-product form-style-1" onSubmit={addSubCategory}>
                    <fieldset className="name">
                        <div className="body-title">Sub Category name <span className="tf-color-1">*</span></div>
                        <input className="flex-grow" type="text" placeholder="Category name" value={SubCategoryName} onChange={HandleSubCategoryName}/>
                    </fieldset>
                    <fieldset className="name">
                        <div className="body-title">Choose Category name <span className="tf-color-1">*</span></div>
                        {/* modify with dynamic data start*/}
                        <div className="custom-select-container">
                            <div className="custom-selected-item" onClick={()=>setIsOpenCategoriesList(!isOpenCategoriesList)}>
                                <span>{selectedCategories}</span>
                            </div>
                            {isOpenCategoriesList && (
                                <div className="custom-dropdown-menu">
                                    <div className="custom-search-input-wrapper">
                                        <input type="text" placeholder='search...' value={searchCategories} onChange={handleSearchCategories} className="custom-search-input" id="custom-search-input" />
                                    </div>
                                    <ul className="custom-dropdown-list">
                                        {filteredCategoriesList.map((itemName) => (
                                            <li key={itemName} onClick={() => handlefilteredCategoriesList(itemName)} className="custom-dropdown-item">
                                                <span>{itemName}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                        </div>
                        {/*modify with dynamic data end*/}

                    </fieldset>
                    <fieldset>
                        <div className="body-title">Upload Cover Image <span className="tf-color-1">*</span></div>
                        <div className="upload-image flex-grow">
                            <div className="item up-load">
                                <label className="uploadfile" for="myFile">
                                    <span className="icon">
                                        <i className="icon-upload-cloud"></i>
                                    </span>
                                    <span className="body-text">Drop your images here or select <span className="tf-color">click to browse</span>
                                    </span>
                                    <input type="file" id="myFile" onChange={handleFileUpload} />
                                    {preview && (
                                        <div className="image-preview">
                                            <img src={preview} alt="Image_Preview" className='prvImg' />
                                        </div>
                                    )}
                                </label>
                            </div>
                        </div>
                    </fieldset>
                    <fieldset className="category">
                        <div className="body-title">Select category icon</div>
                        <div className="custom-select-container">
                            <div className="custom-selected-item" onClick={()=>setIsOpen(!isOpen)}>
                                <DynamicFaIcon name={selectedIcon} />
                                <span>{selectedIcon}</span>
                            </div>
                            {isOpen && (
                                <div className="custom-dropdown-menu">
                                    <div className="custom-search-input-wrapper">
                                        <input type="text" placeholder='search...' value={searchIcons} onChange={handleSearchIcons} className="custom-search-input" id="custom-search-input" />
                                    </div>
                                    <ul className="custom-dropdown-list">
                                        {filteredIconsList.map((itemName) => (
                                            <li key={itemName} onClick={() => handleSelectChange(itemName)} className="custom-dropdown-item">
                                                <DynamicFaIcon name={itemName} className="custom-dropdown-item-icon" />
                                                <span>{itemName}</span>
                                            </li>
                                        ))}
                                    </ul>

                                </div>
                            )}
                        </div>

                    </fieldset>
                    <fieldset>
                        <div className="body-title">Upload Icon<span className="tf-color-1">*</span></div>
                        <div className="upload-image flex-grow">
                            <div className="item up-load">
                                <label className="uploadfile" for="myFile">
                                    <span className="icon">
                                        <i className="icon-upload-cloud"></i>
                                    </span>
                                    <span className="body-text">Drop your images here or select <span className="tf-color">click to browse</span></span>
                                    <input type="file" id="myFile" name="iconfilename" onChange={handleIconUpload} />
                                    {previewIcon && (
                                        <div className="icon-preview">
                                            <img src={previewIcon} alt="icon_Preview" className='prvIcon' />
                                        </div>
                                    )}
                                </label>
                            </div>
                        </div>
                    </fieldset>
                    <fieldset>
                        <div className="body-title">Sub Category Disble/Enble<span className="tf-color-1">*</span></div>
                        <p>OFF</p>
                        <label className="switch">
                            <input type="checkbox" checked={isActive} onChange={handleIsActiveCheckboxChange} />
                            <span className="slider round"></span>
                        </label>
                        <p>ON</p>
                    </fieldset>
                    <fieldset>
                        <div className="body-title">Sub Category New Tag<span className="tf-color-1">*</span></div>
                        <p>OFF</p>
                        <label className="switch">
                            <input type="checkbox" checked={isNewTag} onChange={handleIsNewTagCheckboxChange}  />
                            <span className="slider round"></span>
                        </label>
                        <p>ON</p>
                    </fieldset>

                    <div className="bot">
                        <div></div>
                        <button className="tf-button w208" type="submit">Save</button>
                    </div>
                </form>
            </div>
        </>
    )
}

export default CategoryForm