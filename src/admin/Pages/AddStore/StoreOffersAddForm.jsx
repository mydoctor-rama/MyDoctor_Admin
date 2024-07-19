import React, { useRef, useState } from 'react';
import './AddStore.css';
import useArrowKeyDisable from '../../customhook/useArrowKeyDisable';



function StoreOffersAddForm() {
    const inputRef = useRef(null);

    const [discountTitle, setDiscountTitle] = useState('');
    const [discountPercentage, setDiscountPercentage] = useState('');


    // custom hook
    useArrowKeyDisable(inputRef);


    return (
        <>
            <div class="wg-box wg-box-container">
                <form class="form-new-product form-style-1" >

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