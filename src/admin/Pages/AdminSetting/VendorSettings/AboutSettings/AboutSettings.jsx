import React, { useState, useEffect } from 'react';
import './AboutSettings.css';
import { config } from '../../../../../config';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
function AboutSettings({ permissions }) {
    const [isLoading, setIsLoading] = useState(false);
    const [formData, setFormData] = useState({
        totalViews: permissions.total_views === '1',
        followers: permissions.followers_count === '1',
        calls: permissions.call_count === '1',
        chat: permissions.chat_count === '1',
        products: permissions.product_and_service === '1',
        share: permissions.share === '1',
    });

    useEffect(() => {
        if (permissions) {
            setFormData({
                totalViews: permissions.total_views === '1',
                followers: permissions.followers_count === '1',
                calls: permissions.call_count === '1',
                chat: permissions.chat_count === '1',
                products: permissions.product_and_service === '1',
                share: permissions.share === '1',
            });
        }
    }, [permissions]);

    const handleChange = (e) => {
        const { name, checked } = e.target;
        setFormData((prevData) => ({
            ...prevData,
            [name]: checked,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        try {
            const updatedPermissions = {
                ...permissions,
                total_views: formData.totalViews ? '1' : '0',
                followers_count: formData.followers ? '1' : '0',
                call_count: formData.calls ? '1' : '0',
                chat_count: formData.chat ? '1' : '0',
                product_and_service: formData.products ? '1' : '0',
                share: formData.share ? '1' : '0',
            };

            const response = await fetch(`${config.backEndBaseUrl}api/store/permissions`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(updatedPermissions),
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const result = await response.json();
            if (!result.status) {
                throw new Error('Failed to update about settings');
            }
            toast.success('About settings updated successfully',{ position: 'top-center' });
        } catch (error) {
            console.error('Error updating about settings:', error);
            toast.error('Failed to update about settings',{ position: 'top-center' });

        } finally {
            setIsLoading(false);
        }
    };

    return (
        <>
            <div className="wg-box wg-box-container">
                <form className="form-new-product form-style-1" onSubmit={handleSubmit}>
                    <fieldset>
                        <div className="body-title">Total Views :</div>
                        <label className="switch">
                            <input type="checkbox" name="totalViews" checked={formData.totalViews} onChange={handleChange} />
                            <span className="slider round"></span>
                        </label>
                    </fieldset>
                    <fieldset>
                        <div className="body-title">Followers :</div>
                        <label className="switch">
                            <input type="checkbox" name="followers" checked={formData.followers} onChange={handleChange} />
                            <span className="slider round"></span>
                        </label>
                    </fieldset>
                    <fieldset>
                        <div className="body-title">Calls :</div>
                        <label className="switch">
                            <input type="checkbox" name="calls" checked={formData.calls} onChange={handleChange} />
                            <span className="slider round"></span>
                        </label>
                    </fieldset>
                    <fieldset>
                        <div className="body-title">Chat :</div>
                        <label className="switch">
                            <input type="checkbox" name="chat" checked={formData.chat} onChange={handleChange} />
                            <span className="slider round"></span>
                        </label>
                    </fieldset>
                    <fieldset>
                        <div className="body-title">Product & Service :</div>
                        <label className="switch">
                            <input type="checkbox" name="products" checked={formData.products} onChange={handleChange} />
                            <span className="slider round"></span>
                        </label>
                    </fieldset>
                    <fieldset>
                        <div className="body-title">Share :</div>
                        <label className="switch">
                            <input type="checkbox" name="share" checked={formData.share} onChange={handleChange} />
                            <span className="slider round"></span>
                        </label>
                    </fieldset>

                    <div className="bot">
                        <button type="submit" className="tf-button w208 h10" disabled={isLoading}>{isLoading ? 'Saving...' : 'Save'}</button>
                    </div>
                </form>
            </div>
        </>
    );
}

export default AboutSettings;
