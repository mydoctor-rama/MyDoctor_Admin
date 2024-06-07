import React from 'react';

function CategoryForm() {
    
    return (
        <>
            <div class="wg-box">
                <form class="form-new-product form-style-1" >
                    <fieldset class="name">
                        <div class="body-title">Sub Category name <span class="tf-color-1">*</span></div>
                        <input class="flex-grow" type="text" placeholder="Category name" name="text" tabindex="0" value="" aria-required="true" required="" />
                    </fieldset>
                    <fieldset class="name">
                        <div class="body-title">Choose Category name <span class="tf-color-1">*</span></div>
                        <div class="select flex-grow">
                            <select class="">
                                <option>Select Category</option>
                                <option>Category 1</option>
                                <option>Category 2</option>
                            </select>
                        </div>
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
                    <fieldset class="category">
                        <div class="body-title">Select category icon</div>
                        <div class="select flex-grow">
                            <select class="">
                                <option>Select icon</option>
                                <option>icon 1</option>
                                <option>icon 2</option>
                            </select>
                        </div>

                    </fieldset>
                    <fieldset>
                        <div class="body-title">Upload Icon<span class="tf-color-1">*</span></div>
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
                        <div class="body-title">Sub Category Disble/Enble<span class="tf-color-1">*</span></div>
                        {/*  Rectangular switch  */}
                        <h2></h2>
                        <p>OFF</p>
                        <label class="switch">
                            <input type="checkbox" checked />
                            <span class="slider round"></span>
                        </label>
                        <p>ON</p>
                    </fieldset>
                    <fieldset>
                        <div class="body-title">Sub Category New Tag<span class="tf-color-1">*</span></div>
                        {/*  Rectangular switch  */}
                        <h2></h2>
                        <p>OFF</p>
                        <label class="switch">
                            <input type="checkbox" checked />
                            <span class="slider round"></span>
                        </label>
                        <p>ON</p>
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

export default CategoryForm