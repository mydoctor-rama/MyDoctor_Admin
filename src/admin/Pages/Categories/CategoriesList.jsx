import React, { useEffect, useState } from 'react';
import { config } from '../../../config';
import ImageWithFallback from '../../components/ImageWithFallback/ImageWithFallback';
import { ToastContainer, toast } from 'react-toastify';
import { Plus, Edit2, Trash2, X } from 'lucide-react';
import Loading from '../../../Loading/Loading';

const CategoriesList = () => {
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    
    // Modal State
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isEditMode, setIsEditMode] = useState(false);
    const [currentCatId, setCurrentCatId] = useState(null);
    const [formData, setFormData] = useState({ name: '', icon: '' });
    const [submitting, setSubmitting] = useState(false);
    const [isUploading, setIsUploading] = useState(false);

    useEffect(() => {
        fetchCategories();
    }, []);

    const fetchCategories = async () => {
        try {
            const token = localStorage.getItem('adminToken');
            const response = await fetch(`${config.backEndBaseUrl}categories/`, {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            if (response.ok) {
                const data = await response.json();
                setCategories(data);
            } else {
                toast.error("Failed to fetch categories");
            }
        } catch (error) {
            console.error("Error fetching categories:", error);
            toast.error("Network error");
        } finally {
            setLoading(false);
        }
    };

    const handleOpenModal = (category = null) => {
        if (category) {
            setIsEditMode(true);
            setCurrentCatId(category.id);
            setFormData({ name: category.name || '', icon: category.icon || '' });
        } else {
            setIsEditMode(false);
            setCurrentCatId(null);
            setFormData({ name: '', icon: '' });
        }
        setIsModalOpen(true);
    };

    const handleImageUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        setIsUploading(true);
        const uploadData = new FormData();
        uploadData.append('file', file);

        try {
            const response = await fetch(`${config.backEndBaseUrl}upload/`, {
                method: 'POST',
                body: uploadData
            });

            if (response.ok) {
                const data = await response.json();
                setFormData(prev => ({ ...prev, icon: data.url }));
                toast.success("Image uploaded successfully!");
            } else {
                toast.error("Failed to upload image");
            }
        } catch (error) {
            toast.error("Network error during upload");
        } finally {
            setIsUploading(false);
        }
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setFormData({ name: '', icon: '' });
    };

    const handleInputChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!formData.name.trim()) {
            toast.error("Category name is required");
            return;
        }

        setSubmitting(true);
        try {
            const token = localStorage.getItem('adminToken');
            const url = isEditMode 
                ? `${config.backEndBaseUrl}categories/${currentCatId}`
                : `${config.backEndBaseUrl}categories/`;
            const method = isEditMode ? 'PUT' : 'POST';

            const response = await fetch(url, {
                method: method,
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ name: formData.name, icon: formData.icon })
            });

            if (response.ok) {
                toast.success(`Category ${isEditMode ? 'updated' : 'created'} successfully!`);
                fetchCategories();
                handleCloseModal();
            } else {
                const errorData = await response.json();
                toast.error(errorData.detail || "Action failed");
            }
        } catch (error) {
            toast.error("Network error");
        } finally {
            setSubmitting(false);
        }
    };

    const handleDelete = async (id, name) => {
        if (window.confirm(`Are you sure you want to delete the category "${name}"?`)) {
            try {
                const token = localStorage.getItem('adminToken');
                const response = await fetch(`${config.backEndBaseUrl}categories/${id}`, {
                    method: 'DELETE',
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                });

                if (response.ok) {
                    toast.success("Category deleted successfully");
                    fetchCategories();
                } else {
                    toast.error("Failed to delete category");
                }
            } catch (error) {
                toast.error("Network error");
            }
        }
    };

    return (
        <>
            <div className="fade-in">
                <ToastContainer />
            
            {/* Header Section */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '15px', marginBottom: '30px' }}>
                <div>
                    <h2 style={{ margin: 0, fontSize: '24px', fontWeight: '700' }}>Categories</h2>
                    <p style={{ color: 'var(--text-muted)', marginTop: '5px' }}>Manage all doctor specialties and categories.</p>
                </div>
                <button 
                    onClick={() => handleOpenModal()} 
                    className="btn-primary" 
                    style={{ width: 'auto', padding: '10px 20px', display: 'flex', alignItems: 'center', gap: '8px' }}
                >
                    <Plus size={18} /> Add Category
                </button>
            </div>

            {/* Table Section */}
            <div style={{ background: 'var(--bg-card)', borderRadius: '16px', border: '1px solid var(--border-color)', overflowX: 'auto', boxShadow: 'var(--shadow-sm)' }}>
                {loading ? (
                    <Loading message="Loading categories data..." />
                ) : (
                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <thead>
                            <tr style={{ background: '#F8FAFC', borderBottom: '1px solid var(--border-color)' }}>
                                <th style={{ padding: '16px 20px', textAlign: 'left', color: 'var(--text-muted)', fontWeight: '600', fontSize: '13px', textTransform: 'uppercase' }}>ID</th>
                                <th style={{ padding: '16px 20px', textAlign: 'left', color: 'var(--text-muted)', fontWeight: '600', fontSize: '13px', textTransform: 'uppercase' }}>Name</th>
                                <th style={{ padding: '16px 20px', textAlign: 'left', color: 'var(--text-muted)', fontWeight: '600', fontSize: '13px', textTransform: 'uppercase' }}>Icon Name</th>
                                <th style={{ padding: '16px 20px', textAlign: 'right', color: 'var(--text-muted)', fontWeight: '600', fontSize: '13px', textTransform: 'uppercase' }}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {categories.length === 0 ? (
                                <tr>
                                    <td colSpan="4" style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>No categories found. Click 'Add Category' to create one.</td>
                                </tr>
                            ) : (
                                categories.map((cat) => (
                                    <tr key={cat.id} style={{ borderBottom: '1px solid var(--border-color)', transition: 'background-color 0.2s' }}>
                                        <td style={{ padding: '16px 20px', color: 'var(--text-muted)' }}>#{cat.id}</td>
                                        <td style={{ padding: '16px 20px', fontWeight: '500', color: 'var(--text-main)' }}>{cat.name}</td>
                                        <td style={{ padding: '16px 20px', color: 'var(--text-muted)' }}>
                                            {cat.icon ? <ImageWithFallback src={cat.icon} style={{ height: '30px', width: '30px', objectFit: 'cover', borderRadius: '4px' }} /> : '-'}
                                        </td>
                                        <td style={{ padding: '16px 20px', textAlign: 'right' }}>
                                            <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: '8px', flexWrap: 'nowrap' }}>
                                                <button 
                                                    onClick={() => handleOpenModal(cat)}
                                                    style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--primary)', padding: '6px', transition: 'color 0.2s' }}
                                                    title="Edit Category"
                                                >
                                                    <Edit2 size={18} />
                                                </button>
                                                <button 
                                                    onClick={() => handleDelete(cat.id, cat.name)}
                                                    style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--accent-danger)', padding: '6px', transition: 'color 0.2s' }}
                                                    title="Delete Category"
                                                >
                                                    <Trash2 size={18} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                )}
            </div>
            </div>

            {/* Modal */}
            {isModalOpen && (
                <div style={{
                    position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
                    backgroundColor: 'rgba(15, 23, 42, 0.4)', backdropFilter: 'blur(4px)',
                    display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000
                }}>
                    {/* Modal Box */}
                    <div className="fade-in" style={{
                        background: 'var(--bg-card)', width: '100%', maxWidth: '400px',
                        borderRadius: '20px', padding: '30px', boxShadow: 'var(--shadow-lg)',
                        position: 'relative', border: '1px solid var(--border-color)'
                    }}>
                        <button 
                            onClick={handleCloseModal}
                            style={{ position: 'absolute', top: '20px', right: '20px', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}
                        >
                            <X size={20} />
                        </button>
                        
                        <h3 style={{ marginTop: 0, marginBottom: '25px', fontSize: '20px', color: 'var(--text-main)' }}>
                            {isEditMode ? 'Edit Category' : 'Add New Category'}
                        </h3>
                        
                        <form onSubmit={handleSubmit}>
                            <div style={{ marginBottom: '20px' }}>
                                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500', color: 'var(--text-muted)' }}>
                                    Category Name *
                                </label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleInputChange}
                                    className="input-field"
                                    placeholder="e.g. Cardiologist"
                                    required
                                />
                            </div>
                            
                            <div style={{ marginBottom: '30px' }}>
                                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500', color: 'var(--text-muted)' }}>
                                    Icon/Image
                                </label>
                                <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                                    <input type="file" accept="image/*" onChange={handleImageUpload} disabled={isUploading} className="input-field" style={{ flex: 1 }} />
                                    {isUploading && <span style={{ fontSize: '12px', color: 'var(--primary)' }}>Uploading...</span>}
                                </div>
                                {formData.icon && (
                                    <div style={{ marginTop: '10px' }}>
                                        <ImageWithFallback src={formData.icon} style={{ width: '60px', height: '60px', borderRadius: '8px', objectFit: 'cover' }} />
                                    </div>
                                )}
                            </div>
                            
                            <div style={{ display: 'flex', gap: '15px' }}>
                                <button type="button" onClick={handleCloseModal} style={{ flex: 1, padding: '12px', background: '#F1F5F9', color: 'var(--text-main)', border: 'none', borderRadius: '10px', fontWeight: '500', cursor: 'pointer' }}>
                                    Cancel
                                </button>
                                <button type="submit" disabled={submitting || isUploading} className="btn-primary" style={{ flex: 1, padding: '12px', borderRadius: '10px' }}>
                                    {submitting ? 'Saving...' : 'Save'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </>
    );
};

export default CategoriesList;
