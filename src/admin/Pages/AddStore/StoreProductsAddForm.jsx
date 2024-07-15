import React from 'react';
import './AddStore.css';


function StoreProductsAddForm() {
    return (
        <>
            <div class="wg-box wg-box-container">
                <form class="form-new-product form-style-1" >

                    <fieldset class="name">
                        <div class="body-title">Store name <span class="tf-color-1">*</span></div>
                        <input class="flex-grow" type="text" placeholder="Store name" name="text" tabindex="0" value="" aria-required="true" required="" />
                    </fieldset>

                    <fieldset class="category">
                        <div class="body-title">Select Category <span class="tf-color-1">*</span></div>
                        <div class="select flex-grow">
                            <select class="">
                                <option>Select Category</option>
                                <option> 1</option>
                                <option> 2</option>
                            </select>
                        </div>
                    </fieldset>

                    <fieldset class="category">
                        <div class="body-title">Select Sub-Category </div>
                        <div class="select flex-grow">
                            <select class="">
                                <option>Select Sub-Category</option>
                                <option> 1</option>
                                <option> 2</option>
                            </select>
                        </div>
                    </fieldset>

                    <fieldset class="description">
                        <div class="body-title mb-10">Store Short Description <span class="tf-color-1">*</span></div>
                        <textarea class="mb-10" name="description" placeholder="Store Short Description" tabindex="0" aria-required="true" required=""></textarea>
                        <div class="text-tiny">Do not exceed 100 characters when entering the product name.</div>
                    </fieldset>

                    <fieldset class="name">
                        <div class="body-title">Store Address <span class="tf-color-1">*</span></div>
                        <input class="flex-grow" type="text" placeholder="Store Address state, city, are, near by, pin" name="text" tabindex="0" value="" aria-required="true" required="" />
                        <div class="info-icon">i<span class="tooltip">This is an informative message.</span></div>
                    </fieldset>

                    <fieldset>
                        <div class="body-title">Upload Cover Image <span class="tf-color-1">*</span></div>
                        <div class="upload-image flex-grow">
                            <div class="item up-load">
                                <label class="uploadfile" for="myFile">
                                    <span class="icon">
                                        <i class="icon-upload-cloud"></i>
                                    </span>
                                    <span class="body-text">Drop your images here or select <span class="tf-color">click to browse</span></span>
                                    <input type="file" id="myFile" name="filename" />
                                </label>
                            </div>
                        </div>
                    </fieldset>

                    <fieldset>
                        <div class="body-title">Upload Slider Images </div>
                        <div class="upload-image flex-grow">
                            <div class="item up-load">
                                <label class="uploadfile" for="myFile">
                                    <span class="icon">
                                        <i class="icon-upload-cloud"></i>
                                    </span>
                                    <span class="body-text">Drop your images here or select <span class="tf-color">click to browse</span></span>
                                    <div class="body-text">You need to add at max 4 images. Pay attention to the quality of the pictures you add, comply with the background color standards. Pictures must be in certain dimensions. Notice that the product shows all the details</div>
                                    <input type="file" id="myFile" name="filename" />
                                </label>
                            </div>
                        </div>
                    </fieldset>

                    <fieldset>
                        <div class="body-title">Upload Gallery Images </div>
                        <div class="upload-image flex-grow">
                            <div class="item up-load">
                                <label class="uploadfile" for="myFile">
                                    <span class="icon">
                                        <i class="icon-upload-cloud"></i>
                                    </span>
                                    <span class="body-text">Drop your images here or select <span class="tf-color">click to browse</span></span>
                                    <input type="file" id="myFile" name="filename" />
                                </label>
                            </div>
                        </div>
                    </fieldset>

                    <fieldset>
                        <div class="body-title">Store's Time </div>
                        <table class="name1">
                            <tr>
                                <th>Day</th>
                                <th>Opening Time</th>
                                <th>Closing Time</th>
                            </tr>
                            <tr>
                                <td><select class="time-select">
                                    <option value="09:00">Sundays</option>
                                    <option value="09:00">Monday</option>
                                </select></td>
                                <td><select class="time-select">
                                    <option value="09:00">9:00 AM</option>
                                    <option value="09:00">10:00 AM</option>
                                </select></td>
                                <td><select class="time-select">
                                    <option value="18:00">6:00 PM</option>
                                    <option value="09:00">8:00 AM</option>
                                </select></td>
                            </tr>
                            {/*Repeat the above row for each day of the week */}
                        </table>
                    </fieldset>

                    <fieldset class="description">
                        <div class="body-title mb-10">Store Brief Description </div>
                        <textarea class="mb-10" name="description" placeholder="Store Brief Description" tabindex="0" aria-required="true" required=""></textarea>
                        <div class="text-tiny">Do not exceed 100 characters when entering the product name.</div>
                    </fieldset>

                    <fieldset class="name">
                        <div class="body-title">Store Keywords </div>
                        <input class="flex-grow" type="text" placeholder="Store Keywords" name="text" tabindex="0" value="" aria-required="true" required="" />
                    </fieldset>

                    <fieldset>
                        <div class="body-title">Store Verified <span class="tf-color-1">*</span></div>
                        {/*Rectangular switch */}
                        <h2></h2>
                        <label class="switch">
                            <input type="checkbox" checked />
                            <span class="slider round"></span>
                        </label>
                    </fieldset>

                    <fieldset>
                        <div class="body-title">Store Disble/Enble <span class="tf-color-1">*</span></div>
                        {/*Rectangular switch */}
                        <h2></h2>
                        <label class="switch">
                            <input type="checkbox" checked />
                            <span class="slider round"></span>
                        </label>
                    </fieldset>

                    <fieldset>
                        <div class="body-title">Store Social Media </div>
                        {/*Rectangular switch */}
                        <div class="social-input-container" id="social-input-container">
                            {/*Initial social input field */}
                            <div class="social-input">
                                <i class="fab fa-facebook"></i>
                                <input type="text" placeholder="Facebook" />
                            </div>
                        </div>
                        <div class="social-input-container" id="social-input-container">
                            {/*Initial social input field */}
                            <div class="social-input">
                                <i class="fab fa-instagram"></i>
                                <input type="text" placeholder="Instagram" />
                            </div>
                        </div>
                        <button class="add-social-input" onclick="addSocialInput()">Add Social Input</button>
                    </fieldset>

                    <fieldset>
                        <div class="body-title">Product/Service Name </div>
                        <input class="flex-grow" type="text" placeholder="Product/Service Name" name="text" tabindex="0" value="" aria-required="true" required="" />
                    </fieldset>

                    <fieldset class="category">
                        <div class="body-title">Select Product/Service Category </div>
                        <div class="select flex-grow">
                            <select class="">
                                <option>Select Product/Service Category</option>
                                <option> 1</option>
                                <option> 2</option>
                            </select>
                        </div>
                    </fieldset>

                    <fieldset>
                        <div class="body-title">Create New Product/Service Cetagory </div>
                        <input class="flex-grow" type="text" placeholder="Create New Product/Service Cetagory" name="text" tabindex="0" value="" aria-required="true" required="" />
                    </fieldset>

                    <fieldset>
                        <div class="body-title">Price(MRP) </div>
                        <input class="flex-grow" type="text" placeholder="MRP" name="text" tabindex="0" value="" aria-required="true" required="" />
                    </fieldset>

                    <fieldset>
                        <div class="body-title">Discount Amount</div>
                        <input class="flex-grow" type="text" placeholder="Discount in %" name="text" tabindex="0" value="" aria-required="true" required="" />
                    </fieldset>

                    <fieldset>
                        <div class="body-title">Selling Price</div>
                        <input class="flex-grow" type="text" placeholder="Selling Price" name="text" tabindex="0" value="" aria-required="true" required="" />
                    </fieldset>

                    <fieldset>
                        <div class="body-title">Upload Product/Service Images </div>
                        <div class="upload-image flex-grow">
                            <div class="item up-load">
                                <label class="uploadfile" for="myFile">
                                    <span class="icon">
                                        <i class="icon-upload-cloud"></i>
                                    </span>
                                    <span class="body-text">Drop your images here or select <span class="tf-color">click to browse</span></span>
                                    <input type="file" id="myFile" name="filename" />
                                </label>
                            </div>
                        </div>
                    </fieldset>


                    <fieldset>
                        <div class="body-title">WhatsApp Number </div>
                        <input class="flex-grow" type="number" placeholder="Compare Price" name="text" tabindex="0" value="" aria-required="true" required="" />
                    </fieldset>

                    <fieldset>
                        <div class="body-title">Phone Number </div>
                        <input class="flex-grow" type="number" placeholder="Compare Price" name="text" tabindex="0" value="" aria-required="true" required="" />
                    </fieldset>

                    <fieldset>
                        <div class="body-title">Product Enble/Disble</div>
                        <p>OFF</p>
                        <label class="switch">
                            <input type="checkbox" checked />
                            <span class="slider round"></span>
                        </label>
                        <p>ON</p>
                    </fieldset>


                    <fieldset>
                        <div class="body-title">Stock </div>

                        <div class="radio-buttons">
                            <div class="item">
                                <input class="" type="radio" name="admin-language" id="admin-language1" checked="" />
                                <label class="" for="admin-language1"><span class="body-title-2">In Stock</span></label>
                            </div>
                            <div class="item">
                                <input class="" type="radio" name="admin-language" id="admin-language2" />
                                <label class="" for="admin-language2"><span class="body-title-2">Out off Stock</span></label>
                            </div>
                        </div>
                    </fieldset>

                    <fieldset>
                        <div class="body-title">Select your Cart </div>
                        <div class="radio-buttons">
                            <div class="item">
                                <input class="" type="radio" name="admin-language" id="admin-language1" checked="" />
                                <label class="" for="admin-language1"><span class="body-title-2">Add To Cart</span></label>
                            </div>
                            <div class="item">
                                <input class="" type="radio" name="admin-language" id="admin-language2" />
                                <label class="" for="admin-language2"><span class="body-title-2">Order Now</span></label>
                            </div>
                            <div class="item">
                                <input class="" type="radio" name="admin-language" id="admin-language2" />
                                <label class="" for="admin-language2"><span class="body-title-2">Book Now</span></label>
                            </div>
                        </div>
                    </fieldset>

                    <div class="bot">
                        <div></div>
                        <button class="tf-button w208" type="submit">Save</button>
                    </div>
                </form>
            </div>
        </>
    )
}

export default StoreProductsAddForm