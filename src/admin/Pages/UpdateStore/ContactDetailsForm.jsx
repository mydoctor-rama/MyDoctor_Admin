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

    const [whatsappNumbers, setWhatsappNumbers] = useState([]);
    const [phoneNumbers, setPhoneNumbers] = useState([]);
    const [googleMapLinks, setGoogleMapLinks] = useState([]);
    const [gmails, setGmails] = useState([]);
    const [youtubeLinks, setYoutubeLinks] = useState([]);
    const [facebookLinks, setFacebookLinks] = useState([]);
    const [instagramLinks, setInstagramLinks] = useState([]);
    const [twitterLinks, setTwitterLinks] = useState([]);
    const [websiteLinks, setWebsiteLinks] = useState([]);
    const [others, setOthers] = useState([]);
    const { uid } = useParams();
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();

    const mapDetailsToState = (details) => {
        const map = {
            whatsapp: setWhatsappNumbers,
            phone: setPhoneNumbers,
            google_map: setGoogleMapLinks,
            gmail: setGmails,
            youtube: setYoutubeLinks,
            facebook: setFacebookLinks,
            instagram: setInstagramLinks,
            twitter: setTwitterLinks,
            website: setWebsiteLinks,
            others: setOthers
        };

        details.forEach(detail => {
            const setState = map[detail.type];
            if (setState) {
                setState(prev => [...prev, { value: detail.value, isEnabled: detail.status === 1, isNew: false }]);
            }
        });

        // Ensure at least one field exists for each type if no data is present
        Object.values(map).forEach(setState => {
            setState(prev => prev.length === 0 ? [{ value: '', isEnabled: true, isNew: true }] : prev);
        });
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

    const handleFieldToggle = (setField, field, index) => {
        const newField = [...field];
        newField[index].isEnabled = !newField[index].isEnabled;
        setField(newField);
    };

    const submitContactData = async (event) => {
        event.preventDefault();
        setIsLoading(true);

        const contactData = {
            whatsappNumbers: whatsappNumbers.filter(item => item.value !== ''),
            phoneNumbers: phoneNumbers.filter(item => item.value !== ''),
            googleMapLinks: googleMapLinks.filter(item => item.value !== ''),
            gmails: gmails.filter(item => item.value !== ''),
            youtubeLinks: youtubeLinks.filter(item => item.value !== ''),
            facebookLinks: facebookLinks.filter(item => item.value !== ''),
            instagramLinks: instagramLinks.filter(item => item.value !== ''),
            twitterLinks: twitterLinks.filter(item => item.value !== ''),
            websiteLinks: websiteLinks.filter(item => item.value !== ''),
            others: others.filter(item => item.value !== ''),
        };

        try {
            const response = await fetch(`${config.backEndBaseUrl}api/store/${uid}`, {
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
        setIsLoading(true);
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
            if (result.status && result.data.details) {
                mapDetailsToState(result.data.details);
            }

        } catch (error) {
            console.error('Error fetching store details:', error);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchStore(uid);
    }, [uid]);

    // Custom hooks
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
                            <input ref={inputRef1} className="flex-grow" type="number" placeholder="WhatsApp Number" value={whatsapp.value} onChange={(e) => handleFieldChange(setWhatsappNumbers, whatsappNumbers, index, e.target.value)} />
                            <div>
                                <label className="switch">
                                    <input type="checkbox" checked={whatsapp.isEnabled} onChange={() => handleFieldToggle(setWhatsappNumbers, whatsappNumbers, index)} />
                                    <span className="slider round"></span>
                                </label>
                            </div>
                        </fieldset>
                    ))}
                    <button type="button" className='Add-more bg-success text-light' onClick={() => handleAddField(setWhatsappNumbers, whatsappNumbers)}>+ Add more WhatsApp number</button>

                    {phoneNumbers.map((phone, index) => (
                        <fieldset key={index}>
                            <div className="body-title">Phone Number {index + 1}: </div>
                            {phone.isNew && (
                                <button className='remove-field' type="button" onClick={() => handleRemoveField(setPhoneNumbers, phoneNumbers, index)}> X </button>
                            )}
                            <input ref={inputRef2} className="flex-grow" type="number" placeholder="Phone Number" value={phone.value} onChange={(e) => handleFieldChange(setPhoneNumbers, phoneNumbers, index, e.target.value)} />
                            <div>
                                <label className="switch">
                                    <input type="checkbox" checked={phone.isEnabled} onChange={() => handleFieldToggle(setPhoneNumbers, phoneNumbers, index)} />
                                    <span className="slider round"></span>
                                </label>
                            </div>
                        </fieldset>
                    ))}
                    <button type="button" className='Add-more bg-success text-light' onClick={() => handleAddField(setPhoneNumbers, phoneNumbers)}>+ Add more Phone number</button>

                    {gmails.map((gmail, index) => (
                        <fieldset key={index}>
                            <div className="body-title">Gmail {index + 1}: </div>
                            {gmail.isNew && (
                                <button className='remove-field' type="button" onClick={() => handleRemoveField(setGmails, gmails, index)}> X </button>
                            )}
                            <input className="flex-grow" type="email" placeholder="Gmail" value={gmail.value} onChange={(e) => handleFieldChange(setGmails, gmails, index, e.target.value)} />
                            <div>
                                <label className="switch">
                                    <input type="checkbox" checked={gmail.isEnabled} onChange={() => handleFieldToggle(setGmails, gmails, index)} />
                                    <span className="slider round"></span>
                                </label>
                            </div>
                        </fieldset>
                    ))}
                    <button type="button" className='Add-more bg-success text-light' onClick={() => handleAddField(setGmails, gmails)}>+ Add more Gmail</button>

                    {youtubeLinks.map((youtube, index) => (
                        <fieldset key={index}>
                            <div className="body-title">YouTube Link {index + 1}: </div>
                            {youtube.isNew && (
                                <button className='remove-field' type="button" onClick={() => handleRemoveField(setYoutubeLinks, youtubeLinks, index)}> X </button>
                            )}
                            <input className="flex-grow" type="text" placeholder="YouTube Link" value={youtube.value} onChange={(e) => handleFieldChange(setYoutubeLinks, youtubeLinks, index, e.target.value)} />
                            <div>
                                <label className="switch">
                                    <input type="checkbox" checked={youtube.isEnabled} onChange={() => handleFieldToggle(setYoutubeLinks, youtubeLinks, index)} />
                                    <span className="slider round"></span>
                                </label>
                            </div>
                        </fieldset>
                    ))}
                    <button type="button" className='Add-more bg-success text-light' onClick={() => handleAddField(setYoutubeLinks, youtubeLinks)}>+ Add more YouTube link</button>

                    {googleMapLinks.map((googleMap, index) => (
                        <fieldset key={index}>
                            <div className="body-title">Google Map Link {index + 1}: </div>
                            {googleMap.isNew && (
                                <button className='remove-field' type="button" onClick={() => handleRemoveField(setGoogleMapLinks, googleMapLinks, index)}> X </button>
                            )}
                            <input ref={inputRef3} className="flex-grow" type="text" placeholder="Google Map Link" value={googleMap.value} onChange={(e) => handleFieldChange(setGoogleMapLinks, googleMapLinks, index, e.target.value)} />
                            <div>
                                <label className="switch">
                                    <input type="checkbox" checked={googleMap.isEnabled} onChange={() => handleFieldToggle(setGoogleMapLinks, googleMapLinks, index)} />
                                    <span className="slider round"></span>
                                </label>
                            </div>
                        </fieldset>
                    ))}
                    <button type="button" className='Add-more bg-success text-light' onClick={() => handleAddField(setGoogleMapLinks, googleMapLinks)}>+ Add more Google Map link</button>

                    {facebookLinks.map((facebook, index) => (
                        <fieldset key={index}>
                            <div className="body-title">Facebook Link {index + 1}: </div>
                            {facebook.isNew && (
                                <button className='remove-field' type="button" onClick={() => handleRemoveField(setFacebookLinks, facebookLinks, index)}> X </button>
                            )}
                            <input className="flex-grow" type="text" placeholder="Facebook Link" value={facebook.value} onChange={(e) => handleFieldChange(setFacebookLinks, facebookLinks, index, e.target.value)} />
                            <div>
                                <label className="switch">
                                    <input type="checkbox" checked={facebook.isEnabled} onChange={() => handleFieldToggle(setFacebookLinks, facebookLinks, index)} />
                                    <span className="slider round"></span>
                                </label>
                            </div>
                        </fieldset>
                    ))}
                    <button type="button" className='Add-more bg-success text-light' onClick={() => handleAddField(setFacebookLinks, facebookLinks)}>+ Add more Facebook link</button>

                    {instagramLinks.map((instagram, index) => (
                        <fieldset key={index}>
                            <div className="body-title">Instagram Link {index + 1}: </div>
                            {instagram.isNew && (
                                <button className='remove-field' type="button" onClick={() => handleRemoveField(setInstagramLinks, instagramLinks, index)}> X </button>
                            )}
                            <input className="flex-grow" type="text" placeholder="Instagram Link" value={instagram.value} onChange={(e) => handleFieldChange(setInstagramLinks, instagramLinks, index, e.target.value)} />
                            <div>
                                <label className="switch">
                                    <input type="checkbox" checked={instagram.isEnabled} onChange={() => handleFieldToggle(setInstagramLinks, instagramLinks, index)} />
                                    <span className="slider round"></span>
                                </label>
                            </div>
                        </fieldset>
                    ))}
                    <button type="button" className='Add-more bg-success text-light' onClick={() => handleAddField(setInstagramLinks, instagramLinks)}>+ Add more Instagram link</button>

                    {twitterLinks.map((twitter, index) => (
                        <fieldset key={index}>
                            <div className="body-title">Twitter Link {index + 1}: </div>
                            {twitter.isNew && (
                                <button className='remove-field' type="button" onClick={() => handleRemoveField(setTwitterLinks, twitterLinks, index)}> X </button>
                            )}
                            <input className="flex-grow" type="text" placeholder="Twitter Link" value={twitter.value} onChange={(e) => handleFieldChange(setTwitterLinks, twitterLinks, index, e.target.value)} />
                            <div>
                                <label className="switch">
                                    <input type="checkbox" checked={twitter.isEnabled} onChange={() => handleFieldToggle(setTwitterLinks, twitterLinks, index)} />
                                    <span className="slider round"></span>
                                </label>
                            </div>
                        </fieldset>
                    ))}
                    <button type="button" className='Add-more bg-success text-light' onClick={() => handleAddField(setTwitterLinks, twitterLinks)}>+ Add more Twitter link</button>

                    {websiteLinks.map((website, index) => (
                        <fieldset key={index}>
                            <div className="body-title">Website Link {index + 1}: </div>
                            {website.isNew && (
                                <button className='remove-field' type="button" onClick={() => handleRemoveField(setWebsiteLinks, websiteLinks, index)}> X </button>
                            )}
                            <input className="flex-grow" type="text" placeholder="Website Link" value={website.value} onChange={(e) => handleFieldChange(setWebsiteLinks, websiteLinks, index, e.target.value)} />
                            <div>
                                <label className="switch">
                                    <input type="checkbox" checked={website.isEnabled} onChange={() => handleFieldToggle(setWebsiteLinks, websiteLinks, index)} />
                                    <span className="slider round"></span>
                                </label>
                            </div>
                        </fieldset>
                    ))}
                    <button type="button" className='Add-more bg-success text-light' onClick={() => handleAddField(setWebsiteLinks, websiteLinks)}>+ Add more Website link</button>

                    {others.map((other, index) => (
                        <fieldset key={index}>
                            <div className="body-title">Other Link {index + 1}: </div>
                            {other.isNew && (
                                <button className='remove-field' type="button" onClick={() => handleRemoveField(setOthers, others, index)}> X </button>
                            )}
                            <input className="flex-grow" type="text" placeholder="Other Link" value={other.value} onChange={(e) => handleFieldChange(setOthers, others, index, e.target.value)} />
                            <div>
                                <label className="switch">
                                    <input type="checkbox" checked={other.isEnabled} onChange={() => handleFieldToggle(setOthers, others, index)} />
                                    <span className="slider round"></span>
                                </label>
                            </div>
                        </fieldset>
                    ))}
                    <button type="button" className='Add-more bg-success text-light' onClick={() => handleAddField(setOthers, others)}>+ Add more Other link</button>

                    
                    <div className="bot mx-auto">
                        <button type="submit" className="tf-button w208 h10 px-5" disabled={isLoading}>{isLoading ? 'Saving...' : 'Save'}</button>
                    </div>
                </form>
            </div>
        </>
    );
}

export default ContactDetailsForm;
