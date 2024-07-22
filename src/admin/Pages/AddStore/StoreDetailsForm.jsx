import React, { useEffect, useRef, useState } from 'react';
import './AddStore.css';
import useOutsideClickListener from '../../customhook/useOutsideClickListener';
import useArrowKeyDisable from '../../customhook/useArrowKeyDisable';
import { config } from '../../../config';
import { AiOutlineClose } from "react-icons/ai";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useNavigate } from 'react-router-dom';
import { CKEditor } from '@ckeditor/ckeditor5-react';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';


function StoreDetailsForm() {
    const CategoryMenuRef = useRef(null);
    const inputRef1 = useRef(null);
    const inputRef2 = useRef(null);
    const inputRef3 = useRef(null);

    const [searchCategories, setSearchCategories] = useState('');
    const [isOpenCategoriesList, setIsOpenCategoriesList] = useState(false);
    const [categoriesList, setCategoriesList] = useState([]);
    const [selectedCategories, setSelectedCategories] = useState([]);
    const [storeName, setStoreName] = useState('');
    const [ownerName, setOwnerName] = useState('');
    // const [keywordInput, setKeywordInput] = useState('');
    // const [keywords, setKeywords] = useState([]);
    const [storeState, setStoreState] = useState('');
    const [storeCity, setStoreCity] = useState('');
    const [storeArea, setStoreArea] = useState('');
    const [storeNearBy, setStoreNearBy] = useState('');
    const [storePin, setStorePin] = useState('');
    const [storeShortDesc, setStoreShortDesc] = useState('');
    const [storeLongDesc, setStoreLongDesc] = useState('');
    const [whatsappNumbers, setWhatsappNumbers] = useState([{ value: '', isEnabled: true, isNew: false }]);
    const [phoneNumbers, setPhoneNumbers] = useState([{ value: '', isEnabled: true, isNew: false }]);
    const [googleMapLinks, setGoogleMapLinks] = useState([{ value: '', isEnabled: true, isNew: false }]);
    const [gmails, setGmails] = useState([{ value: '', isEnabled: true, isNew: false }]);
    const [youtubeLinks, setYoutubeLinks] = useState([{ value: '', isEnabled: true, isNew: false }]);
    const [facebookLinks, setFacebookLinks] = useState([{ value: '', isEnabled: true, isNew: false }]);
    const [instagramLinks, setInstagramLinks] = useState([{ value: '', isEnabled: true, isNew: false }]);
    const [twitterLinks, setTwitterLinks] = useState([{ value: '', isEnabled: true, isNew: false }]);
    const [websiteLinks, setWebsiteLinks] = useState([{ value: '', isEnabled: true, isNew: false }]);
    const [others, setOthers] = useState([{ value: '', isEnabled: true, isNew: false }]);

    const [storeTiming, setStoreTiming] = useState([
        { day: 'Sunday', fromTime: '', toTime: '', isEnabled: true },
        { day: 'Monday', fromTime: '', toTime: '', isEnabled: true },
        { day: 'Tuesday', fromTime: '', toTime: '', isEnabled: true },
        { day: 'Wednesday', fromTime: '', toTime: '', isEnabled: true },
        { day: 'Thursday', fromTime: '', toTime: '', isEnabled: true },
        { day: 'Friday', fromTime: '', toTime: '', isEnabled: true },
        { day: 'Saturday', fromTime: '', toTime: '', isEnabled: true },
    ]);

    const navigate = useNavigate();


    const validateTimeFormat = (time) => {
        const timeRegex = /^([01]\d|2[0-3]):([0-5]\d)$/;
        return timeRegex.test(time);
    };

    const validateStoreTiming = () => {
        let hasValidDay = false;

        for (const entry of storeTiming) {
            if (entry.isEnabled) {
                if (entry.fromTime && entry.toTime) {
                    if (!validateTimeFormat(entry.fromTime) || !validateTimeFormat(entry.toTime)) {
                        return { valid: false, message: `Invalid time format for ${entry.day}` };
                    }
                    if (entry.fromTime >= entry.toTime) {
                        return { valid: false, message: `From time should be earlier than to time for ${entry.day}` };
                    }
                    hasValidDay = true;
                }
            } else {
                return { valid: false, message: 'At least one day must have valid timings And Enabled' };
            }
        }

        if (!hasValidDay) {
            return { valid: false, message: 'At least one day must have valid timings' };
        }

        return { valid: true, message: 'All entries are valid' };
    };

    const handleAddField = (setField, field) => {
        setField([...field, { value: '', isEnabled: true, isNew: true }]);
    };

    const handleRemoveField = (setState, state, index) => {
        setState(state.filter((_, i) => i !== index));
    };

    const handleFieldChange = (setField, field, index, value) => {
        const newField = [...field];
        newField[index].value = value;
        setField(newField);
    };

    // const addKeyword = () => {
    //     if (keywordInput.trim() !== '') {
    //         setKeywords(prevKeywords => [...prevKeywords, keywordInput.trim()]);
    //         setKeywordInput('');
    //     }
    // };

    // const removeKeyword = (keywordToRemove) => {
    //     setKeywords(keywords.filter(keyword => keyword !== keywordToRemove));
    // };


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

    const fetchCategories = async (status) => {
        let params = '';
        if (status !== 'all') {
            params = `?status=${status}`;
        }
        try {
            const response = await fetch(`${config.backEndBaseUrl}api/category/childrens${params}`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                },
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const result = await response.json();
            setCategoriesList(result.data); // Assuming response.data is the correct structure
            //console.log(result.data)

        } catch (error) {
            console.error('Error fetching categories:', error);
            // Handle error state or display error message
        }
    };


    const handleFilteredCategoriesList = (itemName, itemUid) => {
        setSelectedCategories(prevSelectedCategories => [
            ...prevSelectedCategories,
            { name: itemName, uid: itemUid }
        ]);
        setCategoriesList(categoriesList.filter(entry => entry.uid !== itemUid))
        setIsOpenCategoriesList(false);
    };

    const removeCategory = (name, uid) => {
        setSelectedCategories(selectedCategories.filter(entry => entry.uid !== uid))
        setCategoriesList(prevCategories => [
            ...prevCategories,
            { name: name, uid: uid }
        ])
    }

    const filteredCategoriesList = categoriesList.length > 0 ? categoriesList.filter(item =>
        item.name.toLowerCase().includes(searchCategories.toLowerCase())
    ) : []


    const addStore = async (event) => {
        event.preventDefault();

        const timeValidate = validateStoreTiming();

        if (storeName == '') {
            toast.error('Store Name is Required', {
                position: 'top-center',
            });
        } else if (ownerName == '') {
            toast.error('Owner Name is Required', {
                position: 'top-center',
            });
        } else if (storeState == '') {
            toast.error('Store State is Required', {
                position: 'top-center',
            });
        } else if (storeCity == '') {
            toast.error('Store City is Required', {
                position: 'top-center',
            });
        } else if (storeArea == '') {
            toast.error('Store Area is Required', {
                position: 'top-center',
            });
        } else if (storeNearBy == '') {
            toast.error('Store Near by is Required', {
                position: 'top-center',
            });
        } else if (storePin == '') {
            toast.error('Store Pin is Required', {
                position: 'top-center',
            });
        } else if (!timeValidate.valid) {
            toast.error(timeValidate.message, {
                position: 'top-center',
            });
        } else {
            const filteredTime = storeTiming.filter(item => item.fromTime && item.toTime);
            const storeData = {
                storeName: storeName,
                ownerName: ownerName,
                storeState: storeState,
                storeCity: storeCity,
                storeArea: storeArea,
                storeNearBy: storeNearBy,
                storePin: storePin,
                storeTiming: filteredTime,
                storeShortDesc: storeShortDesc,
                storeLongDesc: storeLongDesc,
                whatsappNumbers: whatsappNumbers[0].value == '' ? [] : whatsappNumbers,
                phoneNumbers: phoneNumbers[0].value == '' ? [] : phoneNumbers,
                googleMapLinks: googleMapLinks[0].value == '' ? [] : googleMapLinks,
                gmails: gmails[0].value == '' ? [] : gmails,
                youtubeLinks: youtubeLinks[0].value == '' ? [] : youtubeLinks,
                facebookLinks: facebookLinks[0].value == '' ? [] : facebookLinks,
                instagramLinks: instagramLinks[0].value == '' ? [] : instagramLinks,
                twitterLinks: twitterLinks[0].value == '' ? [] : twitterLinks,
                websiteLinks: websiteLinks[0].value == '' ? [] : websiteLinks,
                others: others[0].value == '' ? [] : others,
                selectedCategories: selectedCategories,
                // keywords: keywords
            };
            console.log(storeData)
            try {

                const response = await fetch(`${config.backEndBaseUrl}api/store/add`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(storeData),
                });

                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }

                const result = await response.json();
                if (!result.status) {
                    toast.error(result.errors[0].msg, {
                        position: 'top-center',
                    });
                } else {
                    toast.success(result.message, {
                        position: 'top-center',
                    });
                    await resetForm();
                    navigate('/admin/store/list');
                }
            } catch (error) {
                console.error('Error adding data:', error);
            }
        }




    }


    const resetForm = async () => {
        setSelectedCategories([])
        setStoreName('')
        setOwnerName('')
        // setKeywords([])
        // setKeywordInput('')
        setStoreState('')
        setStoreCity('')
        setStoreArea('')
        setStoreNearBy('')
        storePin('')
        setStoreShortDesc('')
        setStoreLongDesc('')
        setWhatsappNumbers([{ value: '', isEnabled: true }])
        setPhoneNumbers([{ value: '', isEnabled: true }])
        setGoogleMapLinks([{ value: '', isEnabled: true }])
        setGmails([{ value: '', isEnabled: true }])
        setYoutubeLinks([{ value: '', isEnabled: true }])
        setFacebookLinks([{ value: '', isEnabled: true }])
        setInstagramLinks([{ value: '', isEnabled: true }])
        setTwitterLinks([{ value: '', isEnabled: true }])
        setWebsiteLinks([{ value: '', isEnabled: true }])
        setOthers([{ value: '', isEnabled: true }])
        setStoreTiming([
            { day: 'Sunday', fromTime: '', toTime: '', isEnabled: true },
            { day: 'Monday', fromTime: '', toTime: '', isEnabled: true },
            { day: 'Tuesday', fromTime: '', toTime: '', isEnabled: true },
            { day: 'Wednesday', fromTime: '', toTime: '', isEnabled: true },
            { day: 'Thursday', fromTime: '', toTime: '', isEnabled: true },
            { day: 'Friday', fromTime: '', toTime: '', isEnabled: true },
            { day: 'Saturday', fromTime: '', toTime: '', isEnabled: true },
        ])
        await fetchCategories(1)
    }


    useEffect(() => {
        fetchCategories(1)
    }, []);


    // custom hooks
    useOutsideClickListener(CategoryMenuRef, () => {
        setIsOpenCategoriesList(false);
    });

    useArrowKeyDisable(inputRef1);
    useArrowKeyDisable(inputRef2);
    useArrowKeyDisable(inputRef3);
    // _______


    return (
        <>
            <div className="wg-box wg-box-container">
                <ToastContainer />
                <form className="form-new-product form-style-1" onSubmit={addStore}>

                    <fieldset className="name">
                        <div className="body-title">Store/Business name: <span className="tf-color-1">*</span></div>
                        <input className="flex-grow" type="text" placeholder="Store name" name="text" tabIndex="0" value={storeName} onChange={(event) => setStoreName(event.target.value)} />
                    </fieldset>

                    <fieldset className="name">
                        <div className="body-title">Owner name: <span className="tf-color-1">*</span></div>
                        <input className="flex-grow" type="text" placeholder="Owner name" name="text" tabIndex="0" value={ownerName} onChange={(event) => setOwnerName(event.target.value)} />
                    </fieldset>

                    <fieldset className="name">
                        <div className="body-title">Choose Sub-Category: <span className="tf-color-1">*</span></div>
                        <div className="custom-select-container" ref={CategoryMenuRef}>
                            <div className="custom-selected-item" onClick={() => setIsOpenCategoriesList(!isOpenCategoriesList)}>
                                <span>select sub-category ⮟</span>
                            </div>
                            {isOpenCategoriesList && (
                                <div className="custom-dropdown-menu">
                                    <div className="custom-search-input-wrapper">
                                        <input type="text" placeholder='search...' value={searchCategories} onChange={(e) => setSearchCategories(e.target.value)} className="custom-search-input" />
                                    </div>
                                    <ul className="custom-dropdown-list">
                                        {filteredCategoriesList.map((item) => (
                                            <li key={item.uid} onClick={() => handleFilteredCategoriesList(item.name, item.uid)} className="custom-dropdown-item">
                                                <span>{item.name}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                            <div className="selected_categories">
                                {selectedCategories.length > 0 ? (
                                    selectedCategories.map((item) => (
                                        <div key={item.itemUid} className='selectedCats'>
                                            <span>{item.name}</span>
                                            <AiOutlineClose className='icon' onClick={() => removeCategory(item.name, item.uid)} />
                                        </div>
                                    ))
                                ) : ''}
                            </div>
                        </div>
                    </fieldset>

                    {/* <fieldset className="name">
                        <div className="body-title">Set Keywords:</div>
                        <div className="custom-select-container">
                            <div className="keyword-input-container">
                                <input type="text" placeholder="Enter keyword" value={keywordInput} onChange={(e) => setKeywordInput(e.target.value)} />
                                <button type="button" className="add-more-btn" onClick={addKeyword}> Add Keyword</button>
                            </div>
                            <div className="selected_categories">
                                {keywords.map((keyword, index) => (
                                    <div key={index} className='selectedCats'>
                                        <span>{keyword}</span>
                                        <AiOutlineClose className='icon' onClick={() => removeKeyword(keyword)} />
                                    </div>
                                ))}
                            </div>
                        </div>
                    </fieldset> */}

                    {whatsappNumbers.map((whatsapp, index) => (
                        <fieldset key={index}>
                            <div className="body-title">WhatsApp Number {index + 1}: </div>
                            {whatsapp.isNew && (
                                <button className='remove-field' type="button" onClick={() => handleRemoveField(setWhatsappNumbers, whatsappNumbers, index)}> X </button>
                            )}
                            <input ref={inputRef1} className="flex-grow" type="number" placeholder="WhatsApp Number" name="text" tabIndex="0" value={whatsapp.value} onChange={(e) => handleFieldChange(setWhatsappNumbers, whatsappNumbers, index, e.target.value)} />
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
                            {phone.isNew && (
                                <button className='remove-field' type="button" onClick={() => handleRemoveField(setPhoneNumbers, phoneNumbers, index)}> X </button>
                            )}
                            <input ref={inputRef2} className="flex-grow" type="number" placeholder="Phone Number" name="text" tabIndex="0" value={phone.value} onChange={(e) => handleFieldChange(setPhoneNumbers, phoneNumbers, index, e.target.value)} />
                            <div>
                                <label className="switch">
                                    <input type="checkbox" checked={phone.isEnabled} onChange={() => handleFieldToggle(setPhoneNumbers, phoneNumbers, index)} />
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
                            {gmail.isNew && (
                                <button className='remove-field' type="button" onClick={() => handleRemoveField(setGmails, gmails, index)}> X </button>
                            )}
                            <input className="flex-grow" type="email" placeholder="Gmail" name="text" tabIndex="0" value={gmail.value} onChange={(e) => handleFieldChange(setGmails, gmails, index, e.target.value)} />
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
                            {youtube.isNew && (
                                <button className='remove-field' type="button" onClick={() => handleRemoveField(setYoutubeLinks, youtubeLinks, index)}> X </button>
                            )}
                            <input className="flex-grow" type="text" placeholder="YouTube Link" name="text" tabIndex="0" value={youtube.value} onChange={(e) => handleFieldChange(setYoutubeLinks, youtubeLinks, index, e.target.value)} />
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
                            {facebook.isNew && (
                                <button className='remove-field' type="button" onClick={() => handleRemoveField(setFacebookLinks, facebookLinks, index)}> X </button>
                            )}
                            <input className="flex-grow" type="text" placeholder="Facebook Link" name="text" tabIndex="0" value={facebook.value} onChange={(e) => handleFieldChange(setFacebookLinks, facebookLinks, index, e.target.value)} />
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
                            {instagram.isNew && (
                                <button className='remove-field' type="button" onClick={() => handleRemoveField(setInstagramLinks, instagramLinks, index)}> X </button>
                            )}
                            <input className="flex-grow" type="text" placeholder="Instagram Link" name="text" tabIndex="0" value={instagram.value} onChange={(e) => handleFieldChange(setInstagramLinks, instagramLinks, index, e.target.value)} />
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
                            {twitter.isNew && (
                                <button className='remove-field' type="button" onClick={() => handleRemoveField(setTwitterLinks, twitterLinks, index)}> X </button>
                            )}
                            <input className="flex-grow" type="text" placeholder="X Link" name="text" tabIndex="0" value={twitter.value} onChange={(e) => handleFieldChange(setTwitterLinks, twitterLinks, index, e.target.value)} />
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
                            {googleMap.isNew && (
                                <button className='remove-field' type="button" onClick={() => handleRemoveField(setGoogleMapLinks, googleMapLinks, index)}> X </button>
                            )}
                            <input className="flex-grow" type="text" placeholder="Google Map Link" name="text" tabIndex="0" value={googleMap.value} onChange={(e) => handleFieldChange(setGoogleMapLinks, googleMapLinks, index, e.target.value)} />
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
                            {website.isNew && (
                                <button className='remove-field' type="button" onClick={() => handleRemoveField(setWebsiteLinks, websiteLinks, index)}> X </button>
                            )}
                            <input className="flex-grow" type="text" placeholder="Website Link" name="text" tabIndex="0" value={website.value} onChange={(e) => handleFieldChange(setWebsiteLinks, websiteLinks, index, e.target.value)} />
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

                    {others.map((other, index) => (
                        <fieldset key={index}>
                            <div className="body-title">Others {index + 1}: </div>
                            {other.isNew && (
                                <button className='remove-field' type="button" onClick={() => handleRemoveField(setOthers, others, index)}> X </button>
                            )}
                            <input className="others-title-field" type="text" placeholder="Title / Label" name="text" tabIndex="0" value={others.value} onChange={(e) => handleFieldChange(setOthers, others, index, e.target.value)} />
                            <input className="flex-grow" type="text" placeholder="Others" name="text" tabIndex="0" value='' />
                            <div>
                                <label className="switch">
                                    <input type="checkbox" checked={other.isEnabled} onChange={() => handleFieldToggle(setOthers, others, index)} />
                                    <span className="slider round"></span>
                                </label>
                                {/* <span>{website.isEnabled ? 'Enabled' : 'Disabled'}</span> */}
                            </div>
                        </fieldset>
                    ))}
                    <button type="button" className='Add-more' onClick={() => handleAddField(setOthers, others)}>+ Add more others</button>

                    <fieldset className="name">
                        <div className="body-title">Store Address: </div>
                        <div>
                            <input className="flex-grow mb-3" type="text" placeholder="State" name="text" tabIndex="0" value={storeState} onChange={(e) => setStoreState(e.target.value)} />
                            <input className="flex-grow" type="text" placeholder="City" name="text" tabIndex="0" value={storeCity} onChange={(e) => setStoreCity(e.target.value)} />
                        </div>
                        <div>
                            <input className="flex-grow mb-3" type="text" placeholder="Area" name="text" tabIndex="0" value={storeArea} onChange={(e) => setStoreArea(e.target.value)} />
                            <input className="flex-grow" type="text" placeholder="Near by" name="text" tabIndex="0" value={storeNearBy} onChange={(e) => setStoreNearBy(e.target.value)} />
                        </div>
                        <div>
                            <input ref={inputRef3} className="flex-grow" type="number" placeholder="Pin" name="text" tabIndex="0" value={storePin} onChange={(e) => setStorePin(e.target.value)} />
                        </div>

                    </fieldset>

                    <fieldset className="store-timing">
                        <div className="body-title">Store Timing:</div>
                        {storeTiming.map((timing, index) => (
                            <div key={index} className="store-timing-day">
                                <span>{timing.day}</span>
                                <div className="store-timing-time">
                                    <input type="time" value={timing.fromTime} onChange={(e) => handleStoreTimingChange(index, 'fromTime', e.target.value)} />
                                    <span>to</span>
                                    <input type="time" value={timing.toTime} onChange={(e) => handleStoreTimingChange(index, 'toTime', e.target.value)} />
                                    <label className="switch">
                                        <input type="checkbox" checked={timing.isEnabled} onChange={() => handleFieldToggle(setStoreTiming, storeTiming, index)} />
                                        <span className="slider round"></span>
                                    </label>
                                </div>
                            </div>
                        ))}
                    </fieldset>

                    <fieldset className="description">
                        <div className="body-title mb-10">Short Description: </div>
                        <CKEditor
                            editor={ClassicEditor}
                            data={storeShortDesc}
                            onChange={(event, editor) => {
                                const data = editor.getData();
                                setStoreShortDesc(data);
                            }}
                            config={{
                                placeholder: 'Short Description..',
                                removePlugins: ['MediaEmbed'] 
                            }}
                        />
                        {/* <div className="text-tiny">Do not exceed 100 characters when entering the product name.</div> */}
                    </fieldset>

                    <fieldset className="name">
                        <div className="body-title">Long Description: </div>
                        <CKEditor
                            editor={ClassicEditor}
                            data={storeLongDesc}
                            onChange={(event, editor) => {
                                const data = editor.getData();
                                setStoreLongDesc(data);
                            }}
                            config={{
                                placeholder: 'Long Description..',
                            }}
                        />
                    </fieldset>


                    <div className="bot mx-auto">
                        <button type="submit" className="tf-button w208 h10 px-5">Save</button>
                    </div>
                </form>
            </div>
        </>
    );
}

export default StoreDetailsForm;
