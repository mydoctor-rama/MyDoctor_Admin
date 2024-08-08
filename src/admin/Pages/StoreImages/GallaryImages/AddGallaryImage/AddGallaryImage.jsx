import React, { useState, useEffect, useRef } from 'react';
import './AddGallaryImage.css';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useParams } from 'react-router-dom';
import ImageUploading from "react-images-uploading";
import { config } from '../../../../../config';
import { readFileAsBase64 } from '../../../../../utils/fileHandle'
import { useNavigate } from 'react-router-dom';
import SectionMenuLeft from '../../../../components/SectionMenuLeft/SectionMenuLeft';
import { useContext } from 'react';
import { AdminSidebarContext } from '../../../../../context/adminSidebarContext';

function AddGallaryImage() {
    const [images, setImages] = useState([]);

    const maxNumber = 69;
    const {uid} = useParams()
    const navigate = useNavigate();

  
    

    const onChange = (imageList) => {
        setImages(imageList);
    };
  


    const addGallery= async (e) => {
        e.preventDefault();


        if (images.length === 0) {
            toast.error('Please select gallery images', { position: 'top-center' });
        } else {
            const imgArr = await Promise.all(images.map(async (img) => {
                const base64String = await readFileAsBase64(img.file);
                return base64String;
            }));

            const galaryData = {
                images: imgArr.map((img, index) => ({
                    base64: img,
                }))
            };

            try {
                const response = await fetch(`${config.backEndBaseUrl}api/store/gallery/add/${uid}`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(galaryData)
                });

                if (!response.ok) {
                    throw new Error('Network response was not ok');
                }

                const result = await response.json();
                if (result.status) {
                    toast.success(result.message, { position: 'top-center' });
                    navigate(`/admin/store/images/${uid}?tab=2`);
                    resetForm();
                } else {
                    toast.error('Error uploading galary', { position: 'top-center' });
                }
            } catch (error) {
                console.error('Error uploading banner:', error);
                toast.error('Internal server error', { position: 'top-center' });
            }
        }
    }
    const resetForm = () => {
        setImages([]);

    };
  
    const { isSidebar } = useContext(AdminSidebarContext);


    return (
        <>
            <div className="body">
                <ToastContainer />
                <div id="wrapper">
                    <div id="page" className="">
                        <div className="layout-wrap">
                            <SectionMenuLeft />
                            <div className="section-content-right">
                                <div className="main-content" style={{ paddingLeft: isSidebar ? '280px' : '0px' }}>
                                    <div className="main-content-inner">
                                        <div className="wg-box wg-box-container">
                                            <form className="form-new-product form-style-1" onSubmit={addGallery}>
                                                <fieldset>
                                                    <div className="body-title">Gallery Image<span className="tf-color-1">*</span></div>
                                                    <div className="upload-image flex-grow">
                                                        <div className="App">
                                                            <ImageUploading
                                                                multiple
                                                                value={images}
                                                                onChange={onChange}
                                                                maxNumber={maxNumber}
                                                                dataURLKey="data_url"
                                                                acceptType={["jpg", "png", "jpeg"]}
                                                            >
                                                                {({
                                                                    imageList,
                                                                    onImageUpload,
                                                                    onImageRemoveAll,
                                                                    onImageRemove,
                                                                    isDragging,
                                                                    dragProps
                                                                }) => (
                                                                    <div className="upload__image-wrapper">
                                                                        <button
                                                                            type='button'
                                                                            style={isDragging ? { color: "red" } : null}
                                                                            onClick={onImageUpload}
                                                                            {...dragProps}
                                                                            className='btn btn-lg btn-success p-4 m-4'
                                                                        >
                                                                            Select Gallery Images
                                                                        </button>
                                                                        &nbsp;
                                                                        <button
                                                                            type='button'
                                                                            style={imageList.length === 0 ? { display: 'none' } : {}}
                                                                            className='btn btn-lg btn-danger p-4 m-2'
                                                                            onClick={onImageRemoveAll}
                                                                        >
                                                                            Remove all images
                                                                        </button>
                                                                        <div className='prv_img m-2 '>
                                                                            {imageList.map((image, index) => (
                                                                                <div key={index} className="image-item">
                                                                                    <img src={image.data_url} alt="" width="100" />
                                                                                    <div className="image-item__btn-wrapper">
                                                                                        <h4 align="left">image : {index + 1}</h4>
                                                                                        <div className='btn_con'>
                                                                                            <button
                                                                                                type='button'
                                                                                                className='btn btn-lg btn-danger p-2 m-1'
                                                                                                onClick={() => onImageRemove(index)}
                                                                                            >
                                                                                                Remove
                                                                                            </button>
                                                                                        </div>
                                                                                    </div>

                                                                                </div>
                                                                            ))}
                                                                        </div>
                                                                    </div>
                                                                )}
                                                            </ImageUploading>
                                                        </div>
                                                    </div>
                                                </fieldset>

                                                <div className="bot">
                                                    <button className="tf-button w208 mx-auto" type="submit">Save</button>
                                                </div>
                                            </form>

                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </>
    )
}

export default AddGallaryImage