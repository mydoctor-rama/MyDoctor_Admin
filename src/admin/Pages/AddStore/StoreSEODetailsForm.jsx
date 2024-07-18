import React, { useState } from 'react';
import './AddStore.css';


function StoreSEODetailsForm() {
    const [metaTitle, setMetaTitle] = useState('');
    const [metaDescription, setMetaDescription] = useState('');
    const [metaQR, setMetaQR] = useState('');
    return (
        <>
            <div class="wg-box wg-box-container">
                <form class="form-new-product form-style-1" >

                    <fieldset className="name">
                        <div className="body-title">Meta Title:</div>
                        <input className="flex-grow" type="text" placeholder="Meta title" value={metaTitle} onChange={(e) => setMetaTitle(e.target.value)} />
                    </fieldset>

                    <fieldset className="name">
                        <div className="body-title">Meta Description:</div>
                        <textarea className="flex-grow" type="text" placeholder="Meta descriptions" value={metaDescription} onChange={(e) => setMetaDescription(e.target.value)} />
                    </fieldset>

                    <fieldset className="name">
                        <div className="body-title">Meta QR:</div>
                        <input className="flex-grow" type="text" placeholder="Meta QR" value={metaQR} onChange={(e) => setMetaQR(e.target.value)} />
                    </fieldset>

                    <div className="bot">
                        <button className="tf-button w208 mx-auto" type="submit">Save</button>
                    </div>
                </form>
            </div>
        </>
    )
}

export default StoreSEODetailsForm