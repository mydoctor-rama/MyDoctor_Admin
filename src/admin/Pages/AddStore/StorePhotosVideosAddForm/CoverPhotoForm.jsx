import React from 'react'

function CoverPhotoForm() {
    return (
        <>
            <div className="wg-box wg-box-container">
                <form className="form-new-product form-style-1" >
                    <fieldset>
                        <div className="body-title">Cover Photo:</div>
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
                    <fieldset className="name">
                        <div className="body-title">Title Tag:</div>
                        <input className="flex-grow" type="text" placeholder="Latest, Trending, 20% off" name="text" tabindex="0" value="" aria-required="true" required="" />
                    </fieldset>

                    <div className="bot">
                        <button className="tf-button w208 mx-auto" type="submit">Save</button>
                    </div>
                </form>
            </div>
        </>
    )
}

export default CoverPhotoForm