import React, { useEffect, useRef, useState } from 'react';
import './UpdateStore.css';
import useArrowKeyDisable from '../../customhook/useArrowKeyDisable';
import { config } from '../../../config';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useNavigate, useParams } from 'react-router-dom';


function ContactDetailsForm() {
    const inputRef1 = useRef(null);
    const inputRef2 = useRef(null);
    const inputRef3 = useRef(null);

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
    const { uid } = useParams();
    const [isLoading, setIsLoading] = useState(false)

    const navigate = useNavigate();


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

    const handleFieldToggle = (setField, field, index) => {
        const newField = [...field];
        newField[index].isEnabled = !newField[index].isEnabled;
        setField(newField);
    };


    const submitContactData = async (event) => {
        event.preventDefault();
        setIsLoading(true);
        const contactData = {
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
        };
        // console.log(contactData)
        try {

            const response = await fetch(`${config.backEndBaseUrl}api/`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(contactData),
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
                navigate('/admin/store/list');
            }
        } catch (error) {
            console.error('Error adding data:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const fetchStore = async (uid) => {
        setIsLoading(true)
        try {
            const response = await fetch(`${config.backEndBaseUrl}api/store/${uid}`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                },
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const result = await response.json();

            if (result.status) {
                let store = result.data
                if (store.details) {
                    console.log(store.details)
                }
            }

        } catch (error) {
            console.error('Error fetching categories:', error);
            // Handle error state or display error message
        } finally {
            setIsLoading(false)
        }
    };

    useEffect(() => {
        fetchStore(uid)
    }, [])






    // custom hooks
    useArrowKeyDisable(inputRef1);
    useArrowKeyDisable(inputRef2);
    useArrowKeyDisable(inputRef3);
    // _______


    return (
        <>
            <div className="wg-box wg-box-container">
                <ToastContainer />
                <form className="form-new-product form-style-1" onSubmit={submitContactData}>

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

                    <div className="bot mx-auto">
                        <button type="submit" className="tf-button w208 h10 px-5" disabled={isLoading}>{isLoading ? 'Saving...' : 'Save'}</button>
                    </div>
                </form>
            </div>
        </>
    );
}

export default ContactDetailsForm;
