import React from 'react'

function BannerSliderForm() {
    return (
        <>
            <div className="wg-box wg-box-container">
                <form className="form-new-product form-style-1" >
                    <fieldset>
                        <div className="body-title">Upload Photo: </div>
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
                        <input className="flex-grow" type="text" placeholder="Title for photo" name="text" tabindex="0" value="" aria-required="true" required="" />
                    </fieldset>
                    <fieldset>
                        <div className="body-title">Upload Video: </div>
                        <div className="upload-image flex-grow">
                            <div className="item up-load">
                                <label className="uploadfile" for="myFile">
                                    <span className="icon">
                                        <i className="icon-upload-cloud"></i>
                                    </span>
                                    <span className="body-text">Drop your video here or select <span className="tf-color">click to browse</span></span>
                                    <input type="file" id="myFile" name="filename" />
                                </label>
                            </div>
                        </div>
                    </fieldset>
                    <fieldset className="name">
                        <div className="body-title">Youtube Video Link:</div>
                        <input className="flex-grow" type="text" placeholder="Youtube video link" name="text" tabindex="0" value="" aria-required="true" required="" />
                    </fieldset>
                    <fieldset className="name">
                        <div className="body-title">Title Tag:</div>
                        <input className="flex-grow" type="text" placeholder="Title for video" name="text" tabindex="0" value="" aria-required="true" required="" />
                    </fieldset>

                    <div className="bot">
                        <button className="tf-button w208 mx-auto" type="submit">Save</button>
                    </div>
                </form>

            </div>
        </>
    )
}

export default BannerSliderForm