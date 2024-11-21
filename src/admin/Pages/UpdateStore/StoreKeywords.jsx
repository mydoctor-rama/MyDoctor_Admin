import React, { useState, useEffect } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { config } from '../../../config';
import { confirmAlert } from 'react-confirm-alert';
import 'react-confirm-alert/src/react-confirm-alert.css';
import { AiOutlineClose } from "react-icons/ai";
import Select from 'react-select';
import { useParams } from 'react-router-dom';

function StoreKeywords() {
    const { uid } = useParams();
    const [keywordInput, setKeywordInput] = useState(null);
    const [keywords, setKeywords] = useState([]); // Selected keywords
    const [keywordOptions, setKeywordOptions] = useState([]); // Available keywords for dropdown
    const [isLoading, setIsLoading] = useState(false);
    const [storeKeywords, setStoreKeywords] = useState([]);

    const getKeywords = async (store_id) => {
        try {
            const response = await fetch(`${config.backEndBaseUrl}api/store/keywords${store_id ? `?s_id=${store_id}` : ''}`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                },
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const result = await response.json();

            if (store_id) {
                // Set keywords already added to the store
                setStoreKeywords(result.data);
            } else {
                // Set general keywords
                setKeywords(result.data);

                // Prepare dropdown options excluding already selected keywords
                const filteredOptions = result.data
                    .filter((keyword) => !storeKeywords.some((storeKeyword) => storeKeyword.keyword_id === keyword.keyword_id))
                    .map((item) => ({
                        value: item.keyword,
                        label: item.keyword,
                        uid: item.uid,
                    }));

                setKeywordOptions(filteredOptions);
            }
        } catch (error) {
            console.error('Error fetching keywords:', error);
        }
    };
    useEffect(() => {
        const fetchKeywords = async () => {
            await getKeywords(uid); // Fetch store keywords first
            await getKeywords();   // Fetch general keywords and filter them
        };

        fetchKeywords();
    }, [uid]);

    const handleAddKeyword = async (selectedOption) => {
        if (!selectedOption) return;

        console.log(selectedOption)
        setIsLoading(true);

        try {
            const jsonData = { keyword_id: selectedOption.uid };
            const response = await fetch(`${config.backEndBaseUrl}api/store/keywords/add?s_id=${uid}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(jsonData),
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const result = await response.json();
            if (!result.status) {
                toast.error(result.errors[0].msg, { position: 'top-center' });
            } else {
                toast.success(result.message, { position: 'top-center' });

                // Update keywords state
                setStoreKeywords([...storeKeywords, { keyword: selectedOption.value, uid: result.data.uid }]);

                // Remove the added keyword from dropdown options
                setKeywordOptions(keywordOptions.filter(option => option.value !== selectedOption.value));
            }
        } catch (error) {
            console.error('Error adding keyword:', error);
            toast.error('Failed to add keyword', { position: 'top-center' });
        } finally {
            setIsLoading(false);
        }
    };

    const removeKeyword = async (keywordUid) => {
        confirmAlert({
            title: 'Confirm to delete',
            message: 'Are you sure you want to delete this keyword?',
            buttons: [
                {
                    label: 'Yes',
                    onClick: async () => {
                        try {
                            const response = await fetch(`${config.backEndBaseUrl}api/store/keywords/delete?k_id=${keywordUid}`, {
                                method: 'DELETE',
                                headers: {
                                    'Content-Type': 'application/json',
                                },
                            });

                            if (!response.ok) {
                                throw new Error(`HTTP error! status: ${response.status}`);
                            }

                            const result = await response.json();
                            if (result.status) {
                                toast.success(result.message, { position: 'top-center' });
                                const fetchKeywords = async () => {
                                    await getKeywords(uid); // Fetch store keywords first
                                    await getKeywords();   // Fetch general keywords and filter them
                                };

                                fetchKeywords();

                            }

                        } catch (error) {
                            console.error('Error deleting keyword:', error);
                        }
                    }
                },
                {
                    label: 'No',
                    onClick: () => { }
                }
            ]
        });
    };
    const customStyles = {
        control: (provided, state) => ({
            ...provided,
            borderColor: state.isFocused ? '#007BFF' : '#ced4da', // Change border color on focus
            boxShadow: state.isFocused ? '0 0 0 2px rgba(0, 123, 255, 0.25)' : 'none', // Add a light shadow on focus
            borderRadius: '4px', // Rounded corners
            padding: '2px', // Adjust padding
            fontSize: '14px', // Adjust font size
            height: '40px', // Set a consistent height
        }),
        menu: (provided) => ({
            ...provided,
            zIndex: 5, // Ensure the dropdown appears above other elements
        }),
        placeholder: (provided) => ({
            ...provided,
            color: '#6c757d', // Muted placeholder color
            fontSize: '14px',
        }),
        singleValue: (provided) => ({
            ...provided,
            fontSize: '14px',
        }),
        dropdownIndicator: (provided) => ({
            ...provided,
            color: '#6c757d', // Customize dropdown icon color
        }),
        indicatorSeparator: () => ({
            display: 'none', // Remove the separator line between the dropdown and clear icons
        }),
    };

    return (
        <>
            <div className="wg-box wg-box-container">
                <ToastContainer />
                <form className="form-new-product form-style-1">
                    <fieldset className="name">
                        <div className="body-title">Set Store Keywords:</div>
                        <div className="custom-select-container">
                            <div className="keyword-input-container">
                                <Select
                                    options={keywordOptions}
                                    value={keywordInput}
                                    onChange={(selectedOption) => {
                                        setKeywordInput(selectedOption);
                                        handleAddKeyword(selectedOption);
                                    }}
                                    placeholder="Search or select a keyword"
                                    isSearchable
                                    isDisabled={isLoading}
                                    styles={customStyles}
                                />;
                            </div>
                            <div className="selected_categories">
                                {storeKeywords && storeKeywords.length > 0 ? storeKeywords.map((keyword) => (
                                    <div key={keyword.uid} className='selectedCats'>
                                        <span>{keyword.keyword}</span>
                                        <AiOutlineClose className='icon' onClick={() => removeKeyword(keyword.uid)} />
                                    </div>
                                )) : ''}
                            </div>
                        </div>
                    </fieldset>
                </form>
            </div>
        </>
    );
}

export default StoreKeywords;
