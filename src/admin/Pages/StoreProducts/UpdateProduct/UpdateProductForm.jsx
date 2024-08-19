import React, { useState, useContext, useRef, useEffect } from 'react';
import useOutsideClickListener from '../../../customhook/useOutsideClickListener';
import useArrowKeyDisable from '../../../customhook/useArrowKeyDisable';
import './UpdateProduct.css'
import { useParams } from 'react-router-dom';
import { AiOutlineClose } from "react-icons/ai";
import { config } from '../../../../config';
import { ToastContainer, toast } from 'react-toastify';
import { readFileAsBase64 } from '../../../../utils/fileHandle'
import { useNavigate } from 'react-router-dom';


function UpdateProductForm() {
    const { uid } = useParams();


    const KeywordsMenuRef = useRef(null);
    const inputRef1 = useRef(null);
    const inputRef2 = useRef(null);
    const inputRef3 = useRef(null);
    const [isOpenKeywordList, setIsOpenKeywordList] = useState(false);
    const [productName, setProductName] = useState('');
    const [file, setFile] = useState(null);
    // const [preview, setPreview] = useState(null);
    // const fileInputRef = useRef(null);
    const [price, setPrice] = useState('');
    const [discount, setDiscount] = useState('');
    const [sellingPrice, setSellingPrice] = useState('');
    const [searchKeyword, setSearchKeyword] = useState('');
    const [keywordList, setKeywordList] = useState([]);
    const [selectedKeyword, setSelectedKeyword] = useState([]);
    const [isActive, setIsActive] = useState(0);
    const [stockStatus, setStockStatus] = useState('inStock');
    const [cartAction, setCartAction] = useState('addToCart');
    const [isLoading, setIsLoading] = useState(false)
    const navigate = useNavigate();



    const fetchProduct = async (uid) => {

        const response = await fetch(`${config.backEndBaseUrl}api/product/${uid}`, {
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
            let product = result.data
            setPrice(product.price)
            setDiscount(product.discount)
            setSellingPrice(product.selling_price)
            setIsActive(product.status)
            setStockStatus(product.stock_status)
            setProductName(product.name)
            setCartAction(product.cart_action)
            setSelectedKeyword(product.keywords ? product.keywords : [])
        }
    }

    const updateProduct = async (event) => {
        event.preventDefault();
        setIsLoading(true);

        try {
            let fileData = '';

            if (file) {
                // Convert file to Base64 string and wait for the result
                fileData = await readFileAsBase64(file);
            }

            if (!productName) {
                toast.error('Please add Product Name', {
                    position: 'top-center',
                });
                setIsLoading(false);
                return;
            }

            // if (!fileData) {
            //     toast.error('Please add Product Image', {
            //         position: 'top-center',
            //     });
            //     setIsLoading(false);
            //     return;
            // }

            const productData = {
                productName: productName,
                // productImage: fileData,
                keyWords: selectedKeyword,
                price: price,
                discount: discount,
                sellingPrice: sellingPrice,
                isActive: isActive,
                stockStatus: stockStatus,
                cartAction: cartAction,
            };

            const response = await fetch(`${config.backEndBaseUrl}api/product/update/${uid}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(productData),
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
            }
        } catch (error) {
            console.error('Error adding data:', error);
            toast.error('An error occurred while adding the product.', {
                position: 'top-center',
            });
        } finally {
            setIsLoading(false);
        }
    };




    const getKeywords = async () => {

        try {
            const response = await fetch(`${config.backEndBaseUrl}api/keywords`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                },
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const result = await response.json();
            setKeywordList(result.data); // Assuming response.data is the correct structure
            //console.log(result.data)

        } catch (error) {
            console.error('Error fetching categories:', error);
            // Handle error state or display error message
        }
    }

    // Keywords fields
    const filteredKeywordList = keywordList.length > 0 ? keywordList.filter(item =>
        item.keyword.toLowerCase().includes(searchKeyword.toLowerCase())
    ) : [];


    const handleFilteredKeywordList = (itemName, itemUid) => {
        setSelectedKeyword(prevSelectedKeyword => [
            ...prevSelectedKeyword,
            { name: itemName, uid: itemUid }
        ]);
        setKeywordList(keywordList.filter(entry => entry.uid !== itemUid));
        setIsOpenKeywordList(false);
    };

    const removeKeywords = (name, uid) => {
        setSelectedKeyword(selectedKeyword.filter(ele => ele.uid !== uid));
        setKeywordList(prevKeywords => [...prevKeywords, { keyword: name, uid: uid }]);
    };

    useOutsideClickListener(KeywordsMenuRef, () => {
        setIsOpenKeywordList(false);
    });

    useArrowKeyDisable(inputRef1);
    useArrowKeyDisable(inputRef2);
    useArrowKeyDisable(inputRef3);

    useEffect(() => {
        getKeywords()
    }, [])

    useEffect(() => {
        fetchProduct(uid)
    }, [uid])

    const handleIsActiveCheckboxChange = () => {
        setIsActive(isActive == 1 ? 0 : 1);
    };

    // const handleFileChange = (e) => {
    //     const selectedFile = e.target.files[0];
    //     setFile(selectedFile);

    //     if (selectedFile) {
    //         const fileReader = new FileReader();
    //         fileReader.onloadend = () => {
    //             setPreview(fileReader.result);
    //         };
    //         fileReader.readAsDataURL(selectedFile);
    //     } else {
    //         setPreview(null);
    //     }
    // };

    return (
        <>

            <div className="wg-box wg-box-container">
                <ToastContainer />
                <form className="form-new-product form-style-1" onSubmit={updateProduct}>

                    <fieldset>
                        <div className="body-title">Product/Service Name: <span class="tf-color-1">*</span> </div>
                        <input className="flex-grow" type="text" placeholder="Product/Service Name" name="text" tabindex="0" value={productName} onChange={(e) => setProductName(e.target.value)} aria-required="true" required="" />
                    </fieldset>
                    <fieldset className="name">
                        <div className="body-title">Select  Product & Service Category: </div>
                        <div className="custom-select-container" ref={KeywordsMenuRef}>
                            <div className="custom-selected-item" onClick={() => setIsOpenKeywordList(!isOpenKeywordList)}>
                                <span>Select Product & Service Category ⮟</span>
                            </div>
                            {isOpenKeywordList && (
                                <div className="custom-dropdown-menu">
                                    <div className="custom-search-input-wrapper">
                                        <input type="text" placeholder='search...' value={searchKeyword} onChange={(e) => setSearchKeyword(e.target.value)} className="custom-search-input" />
                                    </div>
                                    <ul className="custom-dropdown-list">
                                        {filteredKeywordList.length > 0 ? (
                                            filteredKeywordList.map((item) => (
                                                <li key={item.uid} onClick={() => handleFilteredKeywordList(item.keyword, item.uid)} className="custom-dropdown-item">
                                                    <span>{item.keyword}</span>
                                                </li>
                                            ))
                                        ) : (
                                            <li className="custom-dropdown-item">No keywords found</li>
                                        )}
                                    </ul>
                                </div>
                            )}
                            <div className="selected_categories">
                                {selectedKeyword.length > 0 ? (
                                    selectedKeyword.map((item) => (
                                        <div key={item.uid} className='selectedCats'>
                                            <span>{item.name}</span>
                                            <AiOutlineClose className='icon' onClick={() => removeKeywords(item.name, item.uid)} />
                                        </div>
                                    ))
                                ) : ''}
                            </div>
                        </div>
                    </fieldset>

                    <fieldset>
                        <div className="body-title">Price (MRP):</div>
                        <input
                            ref={inputRef1}
                            className="flex-grow"
                            type="number"
                            placeholder="MRP"
                            name="text"
                            tabIndex="0"
                            value={price}
                            onChange={(e) => {
                                const newPrice = e.target.value;
                                setPrice(newPrice);
                                setSellingPrice(newPrice - (newPrice * discount / 100));
                            }}
                            aria-required="true"
                            required
                        />
                    </fieldset>

                    <fieldset>
                        <div className="body-title">Discount Amount  ({price * discount / 100}):</div>
                        <div style={{display: "flex",alignItems: "center",gap: "10px"}}>
                            <input
                                ref={inputRef2}
                                className="flex-grow"
                                type="number"
                                placeholder="Discount in %"
                                name="text"
                                tabIndex="0"
                                value={discount}
                                onChange={(e) => {
                                    const newDiscount = e.target.value;
                                    setDiscount(newDiscount);
                                    setSellingPrice(price - (price * newDiscount / 100));
                                }}
                                aria-required="true"
                                required
                            />
                            <span style={{ fontSize: '40px' }}>%</span>
                        </div>
                    </fieldset>

                    <fieldset>
                        <div className="body-title">Selling Price: </div>
                        <input
                            readOnly
                            ref={inputRef3}
                            className="flex-grow"
                            type="number"
                            placeholder="Selling Price"
                            name="text"
                            tabIndex="0"
                            value={sellingPrice}
                            aria-required="true"
                            required
                        />  <div className="body-title"></div>
                    </fieldset>
                    {/* 
                    <fieldset>
                        <div className="body-title">Product Image: <span className="tf-color-1">*</span></div>
                        <div className="upload-image flex-grow">
                            <div className="item up-load">
                                <label className="uploadfile" htmlFor="myFile">
                                    <span className="icon">
                                        <i className="icon-upload-cloud"></i>
                                    </span>
                                    <span className="body-text">Drop your images here or select <span className="tf-color">click to browse</span>
                                    </span>
                                    <input type="file" id="myFile" onChange={handleFileChange} ref={fileInputRef} />
                                    {preview && (
                                        <div className="image-preview">
                                            <img src={preview} alt="Image_Preview" className='prvImg' />
                                        </div>
                                    )}
                                </label>
                            </div>
                        </div>
                    </fieldset> */}

                    <fieldset>
                        <div className="body-title">Category Disable/Enable:</div>
                        <label className="switch">
                            <input type="checkbox" checked={isActive} onChange={handleIsActiveCheckboxChange} />
                            <span className="slider round"></span>
                        </label>
                    </fieldset>



                    <fieldset>
                        <div className="body-title">Stock: </div>
                        <div className="radio-buttons">
                            <div className="item">
                                <input
                                    type="radio"
                                    name="stock-status"
                                    id="inStock"
                                    value="inStock"
                                    checked={stockStatus === 'inStock'}
                                    onChange={(e) => setStockStatus(e.target.value)}
                                />
                                <label htmlFor="inStock">
                                    <span className="body-title-2">In Stock</span>
                                </label>
                            </div>
                            <div className="item">
                                <input
                                    type="radio"
                                    name="stock-status"
                                    id="outOfStock"
                                    value="outOfStock"
                                    checked={stockStatus === 'outOfStock'}
                                    onChange={(e) => setStockStatus(e.target.value)}
                                />
                                <label htmlFor="outOfStock">
                                    <span className="body-title-2">Out of Stock</span>
                                </label>
                            </div>
                        </div>
                    </fieldset>

                    <fieldset>
                        <div className="body-title">Select your Cart: </div>
                        <div className="radio-buttons">
                            <div className="item">
                                <input
                                    type="radio"
                                    name="cart-action"
                                    id="addToCart"
                                    value="addToCart"
                                    checked={cartAction === 'addToCart'}
                                    onChange={(e) => setCartAction(e.target.value)}
                                />
                                <label htmlFor="addToCart">
                                    <span className="body-title-2">Add To Cart</span>
                                </label>
                            </div>
                            <div className="item">
                                <input
                                    type="radio"
                                    name="cart-action"
                                    id="orderNow"
                                    value="orderNow"
                                    checked={cartAction === 'orderNow'}
                                    onChange={(e) => setCartAction(e.target.value)}
                                />
                                <label htmlFor="orderNow">
                                    <span className="body-title-2">Order Now</span>
                                </label>
                            </div>
                            <div className="item">
                                <input
                                    type="radio"
                                    name="cart-action"
                                    id="bookNow"
                                    value="bookNow"
                                    checked={cartAction === 'bookNow'}
                                    onChange={(e) => setCartAction(e.target.value)}
                                />
                                <label htmlFor="bookNow">
                                    <span className="body-title-2">Book Now</span>
                                </label>
                            </div>
                        </div>
                    </fieldset>
                    <div className="bot">
                        <button className="tf-button w208 mx-auto" type="submit" disabled={isLoading}>{isLoading ? 'Saving...' : 'Save'}</button>
                    </div>
                </form>
            </div>

        </>
    )

}
export default UpdateProductForm