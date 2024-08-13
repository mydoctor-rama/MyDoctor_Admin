import React, { useEffect, useRef, useState } from 'react';
import './UpdateStore.css';
import useArrowKeyDisable from '../../customhook/useArrowKeyDisable';
import { ToastContainer, toast } from 'react-toastify';
import { config } from '../../../config';
import 'react-toastify/dist/ReactToastify.css';
import { useParams } from 'react-router-dom';




function StoreOffersAddForm() {
    const inputRef = useRef(null);
    const StoreMenuRef = useRef(null);
    const {uid} = useParams();

    const [discountTitle, setDiscountTitle] = useState('');
    const [discountPercentage, setDiscountPercentage] = useState('');

    const handleSubmit = async (event) => {
        event.preventDefault();

        try {


            if (discountTitle == '') {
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
                const response = await fetch(`${config.backEndBaseUrl}api/store/offer/${uid}`, {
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
        setDiscountTitle('');
        setDiscountPercentage('');
    };


    useArrowKeyDisable(inputRef);


    return (
        <>
            <div class="wg-box wg-box-container">
                <form class="form-new-product form-style-1" onSubmit={handleSubmit}>
                    <ToastContainer />
                   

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