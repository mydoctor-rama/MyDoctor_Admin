import React, { useRef, useState } from 'react';
import './AddStore.css';
import useOutsideClickListener from '../../customhook/useOutsideClickListener';
import useArrowKeyDisable from '../../customhook/useArrowKeyDisable';




function StoreProductsAddForm() {
    const ProductCategoryMenuRef = useRef(null);
    const inputRef1 = useRef(null);
    const inputRef2 = useRef(null);
    const inputRef3 = useRef(null);

    const [isOpenCategoriesList, setIsOpenCategoriesList] = useState(false);


    const [productName, setProductName] = useState('');
    const [newProductCategory, setNewProductCategory] = useState('');
    const [price, setPrice] = useState();
    const [discount, setDiscount] = useState();
    const [sellingPrice, setSellingPrice] = useState();

    const [selectedCategories, setSelectedCategories] = useState('Select category');
    const [searchCategories, setSearchCategories] = useState('');
    const [categoriesList, setCategoriesList] = useState([]);




    const handleSearchCategories = (event) => {
        setSearchCategories(event.target.value);
    };

    const filteredCategoriesList = categoriesList.filter(item =>
        item.name.toLowerCase().includes(searchCategories.toLowerCase())
    );
    const handlefilteredCategoriesList = (itemName, itemUid) => {
        setSelectedCategories(itemName);
        setIsOpenCategoriesList(false);
    };

    // custom hooks
    useOutsideClickListener(ProductCategoryMenuRef, () => {
        setIsOpenCategoriesList(false);
    })

    useArrowKeyDisable(inputRef1);
    useArrowKeyDisable(inputRef2);
    useArrowKeyDisable(inputRef3);
    // _________

    return (
        <>
            <div className="wg-box wg-box-container">
                <form className="form-new-product form-style-1" >

                    <fieldset>
                        <div className="body-title">Product/Service Name: <span class="tf-color-1">*</span> </div>
                        <input className="flex-grow" type="text" placeholder="Product/Service Name" name="text" tabindex="0" value={productName} onChange={(e)=>setProductName(e.target.value)} aria-required="true" required="" />
                    </fieldset>

                    <fieldset className="category">
                        <div className="body-title">Select Product/Service Category: <span class="tf-color-1">*</span></div>
                        <div className="custom-select-container" ref={ProductCategoryMenuRef}>
                            <div className="custom-selected-item" onClick={() => setIsOpenCategoriesList(!isOpenCategoriesList)}>
                                <span>{selectedCategories} ⮟</span>
                            </div>
                            {isOpenCategoriesList && (
                                <div className="custom-dropdown-menu">
                                    <div className="custom-search-input-wrapper">
                                        <input type="text" placeholder='search...' value={searchCategories} onChange={handleSearchCategories} className="custom-search-input" />
                                    </div>
                                    <ul className="custom-dropdown-list">
                                        {filteredCategoriesList.map((item) => (
                                            <li key={item.uid} onClick={() => handlefilteredCategoriesList(item.name, item.uid)} className="custom-dropdown-item">
                                                <span>{item.name}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                        </div>
                    </fieldset>

                    <fieldset>
                        <div className="body-title">Create New Product/Service Cetagory: </div>
                        <input className="flex-grow" type="text" placeholder="Create New Product/Service Cetagory" name="text" tabindex="0" value={newProductCategory} onChange={(e)=>setNewProductCategory(e.target.value)} aria-required="true" required="" />
                    </fieldset>

                    <fieldset>
                        <div className="body-title">Price(MRP): </div>
                        <input ref={inputRef1} className="flex-grow" type="Number" placeholder="MRP" name="text" tabindex="0" value={price} onChange={(e)=>setPrice(e.target.value)} aria-required="true" required="" />
                    </fieldset>

                    <fieldset>
                        <div className="body-title">Discount Amount:</div>
                        <input ref={inputRef2} className="flex-grow" type="Number" placeholder="Discount in %" name="text" tabindex="0" value={discount} onChange={(e)=>setDiscount(e.target.value)} aria-required="true" required="" />
                    </fieldset>

                    <fieldset>
                        <div className="body-title">Selling Price:</div>
                        <input ref={inputRef3} className="flex-grow" type="Number" placeholder="Selling Price" name="text" tabindex="0" value={sellingPrice} onChange={(e)=>setSellingPrice(e.target.value)} aria-required="true" required="" />
                    </fieldset>

                    <fieldset>
                        <div className="body-title">Upload Product/Service Images: </div>
                        <div className="upload-image flex-grow">
                            <div className="item up-load">
                                <label className="uploadfile" for="myFile">
                                    <span className="icon">
                                        <i className="icon-upload-cloud"></i>
                                    </span>
                                    <span className="body-text">Drop your images here or select <span className="tf-color">click to browse</span></span>
                                    <input type="file" id="myFile" name="filename" />
                                </label>
                            </div>
                        </div>
                    </fieldset>

                    <fieldset>
                        <div className="body-title">Product Enble/Disble:</div>
                        <p>OFF</p>
                        <label className="switch">
                            <input type="checkbox" checked />
                            <span className="slider round"></span>
                        </label>
                        <p>ON</p>
                    </fieldset>


                    <fieldset>
                        <div className="body-title">Stock: </div>

                        <div className="radio-buttons">
                            <div className="item">
                                <input className="" type="radio" name="admin-language" id="admin-language1" checked="" />
                                <label className="" for="admin-language1"><span className="body-title-2">In Stock</span></label>
                            </div>
                            <div className="item">
                                <input className="" type="radio" name="admin-language" id="admin-language2" />
                                <label className="" for="admin-language2"><span className="body-title-2">Out off Stock</span></label>
                            </div>
                        </div>
                    </fieldset>

                    <fieldset>
                        <div className="body-title">Select your Cart: </div>
                        <div className="radio-buttons">
                            <div className="item">
                                <input className="" type="radio" name="admin-language" id="admin-language1" checked="" />
                                <label className="" for="admin-language1"><span className="body-title-2">Add To Cart</span></label>
                            </div>
                            <div className="item">
                                <input className="" type="radio" name="admin-language" id="admin-language2" />
                                <label className="" for="admin-language2"><span className="body-title-2">Order Now</span></label>
                            </div>
                            <div className="item">
                                <input className="" type="radio" name="admin-language" id="admin-language2" />
                                <label className="" for="admin-language2"><span className="body-title-2">Book Now</span></label>
                            </div>
                        </div>
                    </fieldset>

                    <div className="bot">
                        <button className="tf-button w208 mx-auto" type="submit">Save</button>
                    </div>
                </form>
            </div>
        </>
    )
}

export default StoreProductsAddForm