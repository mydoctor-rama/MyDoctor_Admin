import React, { useEffect, useRef, useState } from 'react';
import './UpdateStore.css';
import useArrowKeyDisable from '../../customhook/useArrowKeyDisable';
import { ToastContainer, toast } from 'react-toastify';
import { config } from '../../../config';
import useOutsideClickListener from '../../customhook/useOutsideClickListener';
import 'react-toastify/dist/ReactToastify.css';




function StoreOffersAddForm() {
    const inputRef = useRef(null);
    const StoreMenuRef = useRef(null);


    const [discountTitle, setDiscountTitle] = useState('');
    const [discountPercentage, setDiscountPercentage] = useState('');

    const [searchStore, setSearchStore] = useState('');
    const [storeName, setStoreName] = useState('');
    const [storeList, setStoreList] = useState([]);
    const [selectedStore, setSelectedStore] = useState('')
    const [isOpenStoreList, setIsOpenStoreList] = useState(false);



    const handleFilteredStoreList = (storeId, storeName) => {
        setStoreName(storeName)
        setSelectedStore(storeId)
        setIsOpenStoreList(false);
    };

    const filteredStoreList = storeList.length > 0 ? storeList.filter(item =>
        item.name.toLowerCase().includes(searchStore.toLowerCase())
    ) : []

    const fetchStore = async () => {

        try {
            const response = await fetch(`${config.backEndBaseUrl}api/store`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                },
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const result = await response.json();
            setStoreList(result.data);

        } catch (error) {
            console.error('Error fetching categories:', error);
        }
    };

    useEffect(() => {
        fetchStore(1);
    }, [])

    const handleSubmit = async (event) => {
        event.preventDefault();

        try {


            if (selectedStore == '') {
                toast.error('Please select a store', {
                    position: 'top-center',
                });
            } else if (discountTitle == '') {
                toast.error('Please discount title', {
                    position: 'top-center',
                });
            } else if (discountPercentage == '') {
                toast.error('Please discount percentage', {
                    position: 'top-center',
                });
            } else {
                let jsonData = {
                    discountTitle: discountTitle,
                    discountPercentage: discountPercentage
                }

                // Send the request
                const response = await fetch(`${config.backEndBaseUrl}api/store/offer/${selectedStore}`, {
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
                    toast.error(result.errors[0].msg, {
                        position: 'top-center',
                    });
                } else {
                    toast.success(result.message, {
                        position: 'top-center',
                    });
                    resetForm();

                }
            }

        } catch (error) {
            console.error('Error adding data:', error);
        }
    };

    const resetForm = () => {
        setSelectedStore('');
        setStoreName('');
        setDiscountTitle('');
        setDiscountPercentage('');
    };

    // custom hook
    useOutsideClickListener(StoreMenuRef, () => {
        setIsOpenStoreList(false);
    })
    useArrowKeyDisable(inputRef);


    return (
        <>
            <div class="wg-box wg-box-container">
                <form class="form-new-product form-style-1" onSubmit={handleSubmit}>
                    <ToastContainer />
                    <fieldset className="name">
                        <div className="body-title">Choose Store: <span className="tf-color-1">*</span></div>
                        <div className="custom-select-container" ref={StoreMenuRef}>
                            <div className="custom-selected-item" onClick={() => setIsOpenStoreList(!isOpenStoreList)}>
                                <span>{storeName == '' ? 'Select Store ⮟' : storeName}</span>
                            </div>
                            {isOpenStoreList && (
                                <div className="custom-dropdown-menu">
                                    <div className="custom-search-input-wrapper">
                                        <input type="text" placeholder='search...' value={searchStore} onChange={(e) => setSearchStore(e.target.value)} className="custom-search-input" />
                                    </div>
                                    <ul className="custom-dropdown-list">
                                        {filteredStoreList.map((item) => (
                                            <li key={item.uid} onClick={() => handleFilteredStoreList(item.uid, item.name)} className="custom-dropdown-item">
                                                <span>{item.name}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                        </div>
                    </fieldset>

                    <fieldset class="name">
                        <div class="body-title">Discount Title:</div>
                        <input class="flex-grow" type="text" placeholder="Discount title" value={discountTitle} onChange={(e) => setDiscountTitle(e.target.value)} name="text" tabindex="0" aria-required="true" required="" />
                    </fieldset>

                    <fieldset>
                        <div class="body-title">Discount Percentage:</div>
                        <input ref={inputRef} class="flex-grow" type="Number" placeholder="Discount in %" value={discountPercentage} onChange={(e) => setDiscountPercentage(e.target.value)} name="text" tabindex="0" aria-required="true" required="" />
                    </fieldset>

                    <div class="bot">
                        <button className="tf-button w208 mx-auto" type="submit">Save</button>
                    </div>
                </form>
            </div>
        </>
    )
}

export default StoreOffersAddForm