import React, { useRef, useState } from 'react';
import './AddStore.css';
import useOutsideClickListener from '../../customhook/useOutsideClickListener';

function StoreDetailsForm() {
    const CategoryMenuRef = useRef(null);
    const SubCategoryMenuRef = useRef(null);

    const [searchCategories, setSearchCategories] = useState('');
    const [isOpenCategoriesList, setIsOpenCategoriesList] = useState(false);
    const [categoriesList, setCategoriesList] = useState([]);
    const [selectedCategories, setSelectedCategories] = useState("Select categories ⮟");

    const [searchSubCategories, setSearchSubCategories] = useState('');
    const [isOpenSubCategoriesList, setIsOpenSubCategoriesList] = useState(false);
    const [subCategoriesList, setSubCategoriesList] = useState([]);  
    const [selectedSubCategories, setSelectedSubCategories] = useState(["Select sub-categories ⮟"]);

    const [whatsappNumbers, setWhatsappNumbers] = useState([{ number: '', isEnabled: true }]);
    const [phoneNumbers, setPhoneNumbers] = useState([{ number: '', isEnabled: true }]);
    const [googleMapLinks, setGoogleMapLinks] = useState([{ link: '', isEnabled: true }]);
    const [gmails, setGmails] = useState([{ email: '', isEnabled: true }]);
    const [youtubeLinks, setYoutubeLinks] = useState([{ link: '', isEnabled: true }]);
    const [facebookLinks, setFacebookLinks] = useState([{ link: '', isEnabled: true }]);
    const [instagramLinks, setInstagramLinks] = useState([{ link: '', isEnabled: true }]);
    const [twitterLinks, setTwitterLinks] = useState([{ link: '', isEnabled: true }]);
    const [websiteLinks, setWebsiteLinks] = useState([{ link: '', isEnabled: true }]);

    const [storeTiming, setStoreTiming] = useState([
        { day: 'Sunday', fromTime:'', toTime:'', isEnabled: true },
        { day: 'Monday', fromTime:'',  toTime:'', isEnabled: true },
        { day: 'Tuesday', fromTime: '', toTime: '', isEnabled: true },
        { day: 'Wednesday', fromTime: '', toTime: '', isEnabled: true },
        { day: 'Thursday', fromTime: '', toTime: '', isEnabled: true },
        { day: 'Friday', fromTime: '', toTime: '', isEnabled: true },
        { day: 'Saturday', fromTime: '', toTime: '', isEnabled: true },
    ]);


    // Dropdown section
    const filteredCategoriesList = categoriesList.filter(item =>
        item.name.toLowerCase().includes(searchCategories.toLowerCase())
    );

    const handlefilteredCategoriesList = (itemName) => {
        setSelectedCategories(itemName);
        setIsOpenCategoriesList(false);
    };

    const filteredSubCategoriesList = subCategoriesList.filter(item =>
        item.name.toLowerCase().includes(searchSubCategories.toLowerCase())
    );

    const handleCategoryCheckboxChange = (category) => {
        setSelectedCategories(prevSelectedCategories => {
            if (prevSelectedCategories.includes(category)) {
                return prevSelectedCategories.filter(cat => cat !== category);
            } else {
                return [...prevSelectedCategories, category];
            }
        });
    };

    const handleSubCategoryCheckboxChange = (subCategory) => {
        setSelectedSubCategories(prevSelectedSubCategories => {
            if (prevSelectedSubCategories.includes(subCategory)) {
                return prevSelectedSubCategories.filter(sub => sub !== subCategory);
            } else {
                return [...prevSelectedSubCategories, subCategory];
            }
        });
    };
    // __________

    // Handle inputs fields logic
    const handleAddField = (setField, field) => {
        setField([...field, { link: '', isEnabled: true }]);
    };

    const handleFieldChange = (setField, field, index, value) => {
        const newField = [...field];
        newField[index].link = value;
        setField(newField);
    };

    const handleFieldToggle = (setField, field, index) => {
        const newField = [...field];
        newField[index].isEnabled = !newField[index].isEnabled;
        setField(newField);
    };

    const handleStoreTimingChange = (index, field, value) => {
        const newStoreTiming = [...storeTiming];
        if (newStoreTiming[index].isEnabled) {
            newStoreTiming[index][field] = value;
            setStoreTiming(newStoreTiming);
        }
    };
    

    // __________

    // Dropdown menu close on outside click
    useOutsideClickListener(CategoryMenuRef, () => {
        setIsOpenCategoriesList(false);
    });

    useOutsideClickListener(SubCategoryMenuRef, () => {
        setIsOpenSubCategoriesList(false);
    });

    const testing = () => {
        console.log(storeTiming);
    };

    return (
        <>
            <div className="wg-box wg-box-container">
                <form className="form-new-product form-style-1">

                    <fieldset className="name">
                        <div className="body-title">Store/Business name: <span className="tf-color-1">*</span></div>
                        <input className="flex-grow" type="text" placeholder="Store name" name="text" tabIndex="0" value="" aria-required="true" required />
                    </fieldset>

                    <fieldset className="name">
                        <div className="body-title">Owner name: <span className="tf-color-1">*</span></div>
                        <input className="flex-grow" type="text" placeholder="Owner name" name="text" tabIndex="0" value="" aria-required="true" required />
                    </fieldset>

                    <fieldset className="name">
                        <div className="body-title">Select Category: <span className="tf-color-1">*</span></div>
                        <div className="custom-select-container" ref={CategoryMenuRef}>
                            <div className="custom-selected-item" onClick={() => setIsOpenCategoriesList(!isOpenCategoriesList)}>
                                <span>{selectedCategories}</span>
                            </div>
                            {isOpenCategoriesList && (
                                <div className="custom-dropdown-menu">
                                    <div className="custom-search-input-wrapper">
                                        <input type="text" placeholder='search...' value={searchCategories} onChange={(e) => setSearchCategories(e.target.value)} className="custom-search-input" />
                                    </div>
                                    <ul className="custom-dropdown-list">
                                        {filteredCategoriesList.map((item) => (
                                            <li key={item.uid} onClick={() => handlefilteredCategoriesList(item.name, item.uid)} className="custom-dropdown-item">
                                                <label>
                                                    <input type="checkbox"
                                                        checked={selectedCategories.includes(item.name)}
                                                        onChange={() => handleCategoryCheckboxChange(item.name)} />
                                                    <span>{item.name}</span>
                                                </label>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                        </div>
                    </fieldset>

                    <fieldset className="category">
                        <div className="body-title">Select Sub-Category: <span className="tf-color-1">*</span></div>
                        <div className="custom-select-container" ref={SubCategoryMenuRef}>
                            <div className="custom-selected-item" onClick={() => setIsOpenSubCategoriesList(!isOpenSubCategoriesList)}>
                                <span>{selectedSubCategories.length > 0 ? selectedSubCategories.join(', ') : 'Select sub-categories'}</span>
                            </div>
                            {isOpenSubCategoriesList && (
                                <div className="custom-dropdown-menu">
                                    <div className="custom-search-input-wrapper">
                                        <input type="text" placeholder="search..." value={searchSubCategories} onChange={(e) => setSearchSubCategories(e.target.value)} className="custom-search-input" />
                                    </div>
                                    <ul className="custom-dropdown-list">
                                        {filteredSubCategoriesList.map((item) => (
                                            <li key={item.uid} className="custom-dropdown-item">
                                                <label>
                                                    <input type="checkbox"
                                                        checked={selectedSubCategories.includes(item.name)}
                                                        onChange={() => handleSubCategoryCheckboxChange(item.name)} />
                                                    <span>{item.name}</span>
                                                </label>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                        </div>
                    </fieldset>

                    {whatsappNumbers.map((whatsapp, index) => (
                        <fieldset key={index}>
                            <div className="body-title">WhatsApp Number {index + 1}: </div>
                            <input className="flex-grow" type="number" placeholder="WhatsApp Number" name="text" tabIndex="0" value={whatsapp.number} onChange={(e) => handleFieldChange(setWhatsappNumbers, whatsappNumbers, index, e.target.value)} aria-required="true" required />
                            <div>
                                <label className="switch">
                                    <input type="checkbox" checked={whatsapp.isEnabled} onChange={() => handleFieldToggle(setWhatsappNumbers, whatsappNumbers, index)} />
                                    <span className="slider round"></span>
                                </label>
                                {/* <span>{whatsapp.isEnabled ? 'Enabled' : 'Disabled'}</span> */}
                            </div>
                        </fieldset>
                    ))}
                    <button type="button" className='Add-more' onClick={() => handleAddField(setWhatsappNumbers, whatsappNumbers)}>+ Add more WhatsApp number</button>

                    {phoneNumbers.map((phone, index) => (
                        <fieldset key={index}>
                            <div className="body-title">Phone Number {index + 1}: </div>
                            <input className="flex-grow" type="number" placeholder="Phone Number" name="text" tabIndex="0" value={phone.number} onChange={(e) => handleFieldChange( setPhoneNumbers, phoneNumbers, index, e.target.value)} aria-required="true" required />
                            <div>
                                <label className="switch">
                                    <input type="checkbox" checked={phone.isEnabled} onChange={() => handleFieldToggle(setPhoneNumbers,phoneNumbers, index,)} />
                                    <span className="slider round"></span>
                                </label>
                                {/* <span>{phone.isEnabled ? 'Enabled' : 'Disabled'}</span> */}
                            </div>
                        </fieldset>
                    ))}
                    <button type="button" className='Add-more' onClick={() => handleAddField(setPhoneNumbers, phoneNumbers)}>+ Add more Phone number</button>

                    {gmails.map((gmail, index) => (
                        <fieldset key={index}>
                            <div className="body-title">Gmail {index + 1}: </div>
                            <input className="flex-grow" type="email" placeholder="Gmail" name="text" tabIndex="0" value={gmail.email} onChange={(e) => handleFieldChange(setGmails, gmails, index, e.target.value)} aria-required="true" required />
                            <div>
                                <label className="switch">
                                    <input type="checkbox" checked={gmail.isEnabled} onChange={() => handleFieldToggle(setGmails, gmails, index)} />
                                    <span className="slider round"></span>
                                </label>
                                {/* <span>{gmail.isEnabled ? 'Enabled' : 'Disabled'}</span> */}
                            </div>
                        </fieldset>
                    ))}
                    <button type="button" className='Add-more' onClick={() => handleAddField(setGmails, gmails)}>+ Add more Gmail</button>

                    {youtubeLinks.map((youtube, index) => (
                        <fieldset key={index}>
                            <div className="body-title">YouTube Link {index + 1}: </div>
                            <input className="flex-grow" type="text" placeholder="YouTube Link" name="text" tabIndex="0" value={youtube.link} onChange={(e) => handleFieldChange(setYoutubeLinks, youtubeLinks, index, e.target.value)} aria-required="true" required />
                            <div>
                                <label className="switch">
                                    <input type="checkbox" checked={youtube.isEnabled} onChange={() => handleFieldToggle(setYoutubeLinks, youtubeLinks, index)} />
                                    <span className="slider round"></span>
                                </label>
                                {/* <span>{youtube.isEnabled ? 'Enabled' : 'Disabled'}</span> */}
                            </div>
                        </fieldset>
                    ))}
                    <button type="button" className='Add-more' onClick={() => handleAddField(setYoutubeLinks, youtubeLinks)}>+ Add more YouTube link</button>

                    {facebookLinks.map((facebook, index) => (
                        <fieldset key={index}>
                            <div className="body-title">Facebook Link {index + 1}: </div>
                            <input className="flex-grow" type="text" placeholder="Facebook Link" name="text" tabIndex="0" value={facebook.link} onChange={(e) => handleFieldChange(setFacebookLinks, facebookLinks, index, e.target.value)} aria-required="true" required />
                            <div>
                                <label className="switch">
                                    <input type="checkbox" checked={facebook.isEnabled} onChange={() => handleFieldToggle(setFacebookLinks, facebookLinks, index)} />
                                    <span className="slider round"></span>
                                </label>
                                {/* <span>{facebook.isEnabled ? 'Enabled' : 'Disabled'}</span> */}
                            </div>
                        </fieldset>
                    ))}
                    <button type="button" className='Add-more' onClick={() => handleAddField(setFacebookLinks, facebookLinks)}>+ Add more Facebook link</button>

                    {instagramLinks.map((instagram, index) => (
                        <fieldset key={index}>
                            <div className="body-title">Instagram Link {index + 1}: </div>
                            <input className="flex-grow" type="text" placeholder="Instagram Link" name="text" tabIndex="0" value={instagram.link} onChange={(e) => handleFieldChange(setInstagramLinks, instagramLinks, index, e.target.value)} aria-required="true" required />
                            <div>
                                <label className="switch">
                                    <input type="checkbox" checked={instagram.isEnabled} onChange={() => handleFieldToggle(setInstagramLinks, instagramLinks, index)} />
                                    <span className="slider round"></span>
                                </label>
                                {/* <span>{instagram.isEnabled ? 'Enabled' : 'Disabled'}</span> */}
                            </div>
                        </fieldset>
                    ))}
                    <button type="button" className='Add-more' onClick={() => handleAddField(setInstagramLinks, instagramLinks)}>+ Add more Instagram link</button>

                    {twitterLinks.map((twitter, index) => (
                        <fieldset key={index}>
                            <div className="body-title">X Link {index + 1}: </div>
                            <input className="flex-grow" type="text" placeholder="X Link" name="text" tabIndex="0" value={twitter.link} onChange={(e) => handleFieldChange(setTwitterLinks, twitterLinks, index, e.target.value)} aria-required="true" required />
                            <div>
                                <label className="switch">
                                    <input type="checkbox" checked={twitter.isEnabled} onChange={() => handleFieldToggle(setTwitterLinks, twitterLinks, index)} />
                                    <span className="slider round"></span>
                                </label>
                                {/* <span>{instagram.isEnabled ? 'Enabled' : 'Disabled'}</span> */}
                            </div>
                        </fieldset>
                    ))}
                    <button type="button" className='Add-more' onClick={() => handleAddField(setTwitterLinks, twitterLinks)}>+ Add more X link</button>

                    {googleMapLinks.map((googleMap, index) => (
                        <fieldset key={index}>
                            <div className="body-title">Google Map Link {index + 1}: </div>
                            <input className="flex-grow" type="text" placeholder="Google Map Link" name="text" tabIndex="0" value={googleMap.link} onChange={(e) => handleFieldChange(setGoogleMapLinks, googleMapLinks, index, e.target.value)} aria-required="true" required />
                            <div>
                                <label className="switch">
                                    <input type="checkbox" checked={googleMap.isEnabled} onChange={() => handleFieldToggle(setGoogleMapLinks, googleMapLinks, index)} />
                                    <span className="slider round"></span>
                                </label>
                                {/* <span>{googleMap.isEnabled ? 'Enabled' : 'Disabled'}</span> */}
                            </div>
                        </fieldset>
                    ))}
                    <button type="button" className='Add-more' onClick={() => handleAddField(setGoogleMapLinks, googleMapLinks)}>+ Add more Google Map link</button>

                    {websiteLinks.map((website, index) => (
                        <fieldset key={index}>
                            <div className="body-title">Website Link {index + 1}: </div>
                            <input className="flex-grow" type="text" placeholder="Website Link" name="text" tabIndex="0" value={website.link} onChange={(e) => handleFieldChange(setWebsiteLinks, websiteLinks, index, e.target.value)} aria-required="true" required />
                            <div>
                                <label className="switch">
                                    <input type="checkbox" checked={website.isEnabled} onChange={() => handleFieldToggle(setWebsiteLinks, websiteLinks, index)} />
                                    <span className="slider round"></span>
                                </label>
                                {/* <span>{website.isEnabled ? 'Enabled' : 'Disabled'}</span> */}
                            </div>
                        </fieldset>
                    ))}
                    <button type="button" className='Add-more' onClick={() => handleAddField(setWebsiteLinks, websiteLinks)}>+ Add more Website link</button>

                    <fieldset className="name">
                        <div className="body-title">Store Address: </div>
                        <textarea className="flex-grow" type="text" placeholder="Store Address state, city, area, near by, pin" name="text" tabIndex="0" value="" aria-required="true" required />
                    </fieldset>

                    <fieldset className="store-timing">
                        <div className="body-title">Store Timing:</div>
                        {storeTiming.map((timing, index) => (
                            <div key={index} className="store-timing-day">
                                <span>{timing.day}</span>
                                <div className="store-timing-time">
                                    <input type="time" value={timing.fromTime} onChange={(e) => handleStoreTimingChange(index, 'fromTime', e.target.value)}/>
                                    <span>to</span>
                                    <input type="time" value={timing.toTime} onChange={(e) => handleStoreTimingChange(index, 'toTime', e.target.value)}/>
                                    <label className="switch">
                                        <input type="checkbox" checked={timing.isEnabled} onChange={()=>handleFieldToggle(setStoreTiming, storeTiming, index)} />
                                        <span className="slider round"></span>
                                    </label>
                                </div>
                            </div>
                        ))}
                    </fieldset>

                    <fieldset class="description">
                        <div class="body-title mb-10">Short Description: </div>
                        <textarea class="mb-10" name="description" placeholder="Short Description.." tabindex="0" aria-required="true" required=""></textarea>
                        <div class="text-tiny">Do not exceed 100 characters when entering the product name.</div>
                    </fieldset>

                    <fieldset className="name">
                        <div className="body-title">Long Description: </div>
                        <textarea className="flex-grow" placeholder="Long Description.." name="text" tabIndex="0" value="" aria-required="true" required></textarea>
                    </fieldset>

                    
                    <div className="bot mx-auto">
                        <button type="submit" className="tf-button w208 h10 px-5" onClick={testing}>Save</button>
                    </div>
                </form>
            </div>
        </>
    );
}

export default StoreDetailsForm;
