import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ImageWithFallback from '../../components/ImageWithFallback/ImageWithFallback';
import { config } from '../../../config';
import { ToastContainer, toast } from 'react-toastify';
import { CheckCircle, XCircle, Search, Edit2, Trash2, Plus, X, Eye, DollarSign, Star, FileText, Ban, ArrowUp, ArrowDown, ArrowUpDown, ChevronLeft, ChevronRight, Play } from 'lucide-react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import InputAdornment from '@mui/material/InputAdornment';
import Loading from '../../../Loading/Loading';

const DoctorsList = () => {
    const [doctors, setDoctors] = useState([]);
    const [loading, setLoading] = useState(true);
    
    // Pagination & Sorting State
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage] = useState(10);
    const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });
    
    // Modal State
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isEditMode, setIsEditMode] = useState(false);
    const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
    const [selectedDoctor, setSelectedDoctor] = useState(null);
    const [currentDoctorId, setCurrentDoctorId] = useState(null);
    const [formData, setFormData] = useState({ name: '', email: '', password: '', mobile: '', profile_image: '', category_id: '', bio: '', document_image: '' });
    const [submitting, setSubmitting] = useState(false);
    const [isUploading, setIsUploading] = useState(false);
    const [isDocUploading, setIsDocUploading] = useState(false);
    const [zoomedImage, setZoomedImage] = useState(null);
    const [categories, setCategories] = useState([]);
    
    const navigate = useNavigate();

    useEffect(() => {
        fetchDoctors();
        fetchCategories();
    }, []);

    const fetchCategories = async () => {
        try {
            const token = localStorage.getItem('adminToken');
            const response = await fetch(`${config.backEndBaseUrl}categories/`, {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            if (response.ok) {
                const data = await response.json();
                setCategories(data);
            }
        } catch (error) {
            console.error("Error fetching categories", error);
        }
    };

    const fetchDoctors = async () => {
        try {
            const token = localStorage.getItem('adminToken');
            const response = await fetch(`${config.backEndBaseUrl}admin/doctors`, {
                headers: { 'Authorization': `Bearer ${token}` }
            });

            if (response.ok) {
                const data = await response.json();
                setDoctors(data);
            } else {
                toast.error("Failed to fetch doctors");
            }
        } catch (error) {
            toast.error("Network error");
        } finally {
            setLoading(false);
        }
    };

    const handleOpenModal = (doctor = null) => {
        if (doctor) {
            setIsEditMode(true);
            setCurrentDoctorId(doctor.id);
            setFormData({ name: doctor.name || '', email: doctor.email || '', password: '', mobile: doctor.mobile || '', profile_image: doctor.profile_image || '', category_id: doctor.category_id || '', bio: doctor.bio || '', document_image: doctor.document_image || '' });
        } else {
            setIsEditMode(false);
            setCurrentDoctorId(null);
            setFormData({ name: '', email: '', password: '', mobile: '', profile_image: '', category_id: '', bio: '', document_image: '' });
        }
        setIsModalOpen(true);
    };

    const handleCloseModal = () => setIsModalOpen(false);
    const handleOpenDetails = (doctor) => {
        setSelectedDoctor(doctor);
        setIsDetailsModalOpen(true);
    };

    const handleCloseDetails = () => {
        setIsDetailsModalOpen(false);
        setSelectedDoctor(null);
    };

    const handleInputChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleImageUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        setIsUploading(true);
        const uploadData = new FormData();
        uploadData.append('file', file);

        try {
            const response = await fetch(`${config.backEndBaseUrl}upload/`, { method: 'POST', body: uploadData });
            if (response.ok) {
                const data = await response.json();
                setFormData(prev => ({ ...prev, profile_image: data.url }));
                toast.success("Image uploaded!");
            } else {
                toast.error("Upload failed");
            }
        } catch (error) {
            toast.error("Network error");
        } finally {
            setIsUploading(false);
        }
    };

    const handleDocumentUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        setIsDocUploading(true);
        const uploadData = new FormData();
        uploadData.append('file', file);

        try {
            const response = await fetch(`${config.backEndBaseUrl}upload/`, { method: 'POST', body: uploadData });
            if (response.ok) {
                const data = await response.json();
                setFormData(prev => ({ ...prev, document_image: data.url }));
                toast.success("Document uploaded!");
            } else {
                toast.error("Document upload failed");
            }
        } catch (error) {
            toast.error("Network error");
        } finally {
            setIsDocUploading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        try {
            const token = localStorage.getItem('adminToken');
            const url = isEditMode ? `${config.backEndBaseUrl}admin/users/${currentDoctorId}` : `${config.backEndBaseUrl}admin/users`;
            const method = isEditMode ? 'PUT' : 'POST';
            
            const payload = { ...formData, role: 'doctor' };
            if (payload.category_id) payload.category_id = parseInt(payload.category_id);
            else delete payload.category_id;
            
            if (isEditMode) {
                delete payload.email;
                delete payload.password;
                delete payload.role;
            }

            const response = await fetch(url, {
                method,
                headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            if (response.ok) {
                toast.success(`Doctor ${isEditMode ? 'updated' : 'created'}!`);
                fetchDoctors();
                handleCloseModal();
            } else {
                const err = await response.json();
                toast.error(err.detail || "Action failed");
            }
        } catch (error) {
            toast.error("Network error");
        } finally {
            setSubmitting(false);
        }
    };

    const handleDelete = async (id, name) => {
        if (window.confirm(`Delete doctor ${name}?`)) {
            try {
                const token = localStorage.getItem('adminToken');
                const response = await fetch(`${config.backEndBaseUrl}admin/users/${id}`, {
                    method: 'DELETE',
                    headers: { 'Authorization': `Bearer ${token}` }
                });
                if (response.ok) {
                    toast.success("Doctor deleted");
                    fetchDoctors();
                } else {
                    toast.error("Failed to delete");
                }
            } catch (error) {
                toast.error("Network error");
            }
        }
    };

    const updateStatus = async (id, action) => {
        try {
            const token = localStorage.getItem('adminToken');
            let url = `${config.backEndBaseUrl}admin/users/${id}/${action}`;
            if (action === 'approve' || action === 'reject') {
                url = `${config.backEndBaseUrl}admin/doctors/${id}/${action}`;
            }
            
            const response = await fetch(url, {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            if (response.ok) {
                toast.success(`Doctor ${action}d successfully`);
                fetchDoctors(); // Refresh list
            } else {
                toast.error(`Failed to ${action} doctor`);
            }
        } catch (error) {
            toast.error("Network error");
        }
    };

    const getStatusStyle = (status) => {
        switch (status?.toLowerCase()) {
            case 'active':
            case 'approved':
                return { bg: '#D1FAE5', color: '#065F46' };
            case 'pending':
                return { bg: '#FEF3C7', color: '#92400E' };
            case 'suspended':
            case 'rejected':
                return { bg: '#FEE2E2', color: '#991B1B' };
            default:
                return { bg: '#F1F5F9', color: '#475569' };
        }
    };

    // Sorting logic
    const handleSort = (key) => {
        let direction = 'asc';
        if (sortConfig.key === key && sortConfig.direction === 'asc') {
            direction = 'desc';
        }
        setSortConfig({ key, direction });
    };

    const sortedDoctors = [...doctors].sort((a, b) => {
        if (!sortConfig.key) return 0;
        
        let aValue = a[sortConfig.key];
        let bValue = b[sortConfig.key];

        if (sortConfig.key === 'category') {
            aValue = a.category?.name || '';
            bValue = b.category?.name || '';
        }

        // Handle string comparison nicely
        if (typeof aValue === 'string') aValue = aValue.toLowerCase();
        if (typeof bValue === 'string') bValue = bValue.toLowerCase();

        if (aValue < bValue) return sortConfig.direction === 'asc' ? -1 : 1;
        if (aValue > bValue) return sortConfig.direction === 'asc' ? 1 : -1;
        return 0;
    });

    // Pagination logic
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentDoctors = sortedDoctors.slice(indexOfFirstItem, indexOfLastItem);
    const totalPages = Math.ceil(sortedDoctors.length / itemsPerPage);

    const handlePageChange = (pageNumber) => setCurrentPage(pageNumber);

    const SortIcon = ({ columnKey }) => {
        if (sortConfig.key !== columnKey) return <ArrowUpDown size={14} style={{ marginLeft: '4px', opacity: 0.3 }} />;
        if (sortConfig.direction === 'asc') return <ArrowUp size={14} style={{ marginLeft: '4px' }} />;
        return <ArrowDown size={14} style={{ marginLeft: '4px' }} />;
    };

    const formatDoctorName = (doc) => {
        const name = doc.name || 'Unnamed Doctor';
        if (doc.status === 'active' || doc.status === 'verified') {
            return name.startsWith('Dr.') ? name : `Dr. ${name}`;
        }
        return name;
    };

    return (
        <>
            <div className="fade-in">
                <ToastContainer />
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 2, mb: 3 }}>
                <Box>
                    <Typography variant="h5" sx={{ fontWeight: 700, color: 'var(--text-main)', m: 0 }}>Doctors Directory</Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>Manage all registered doctors and their statuses.</Typography>
                </Box>
                <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', flex: 1, justifyContent: 'flex-end', alignItems: 'center' }}>
                    <TextField 
                        placeholder="Search doctors..." 
                        size="small"
                        InputProps={{
                            startAdornment: <InputAdornment position="start"><Search size={18} /></InputAdornment>,
                            sx: { borderRadius: '12px', background: '#fff' }
                        }}
                        sx={{ flex: '1 1 200px', maxWidth: '300px' }}
                    />
                    <Button 
                        variant="contained" 
                        onClick={() => handleOpenModal()}
                        startIcon={<Plus size={18} />}
                        sx={{ borderRadius: '10px', textTransform: 'none', px: 3, py: 1, background: 'var(--primary)', boxShadow: 'none', '&:hover': { background: 'var(--primary)', filter: 'brightness(0.9)', boxShadow: 'none' } }}
                    >
                        Add Doctor
                    </Button>
                </Box>
            </Box>

            <div className="table-responsive-container">
                {loading ? <Loading message="Loading doctors data..." /> : (
                    <table className="directory-table">
                        <thead>
                            <tr>
                                <th onClick={() => handleSort('name')} style={{ cursor: 'pointer', userSelect: 'none' }}>
                                    <div style={{ display: 'flex', alignItems: 'center' }}>Doctor <SortIcon columnKey="name" /></div>
                                </th>
                                <th onClick={() => handleSort('category')} style={{ cursor: 'pointer', userSelect: 'none' }}>
                                    <div style={{ display: 'flex', alignItems: 'center' }}>Specialty <SortIcon columnKey="category" /></div>
                                </th>
                                <th onClick={() => handleSort('experience_years')} style={{ cursor: 'pointer', userSelect: 'none' }}>
                                    <div style={{ display: 'flex', alignItems: 'center' }}>Experience <SortIcon columnKey="experience_years" /></div>
                                </th>
                                <th onClick={() => handleSort('status')} style={{ cursor: 'pointer', userSelect: 'none' }}>
                                    <div style={{ display: 'flex', alignItems: 'center' }}>Status <SortIcon columnKey="status" /></div>
                                </th>
                                <th style={{ textAlign: 'right' }}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {currentDoctors.length === 0 ? (
                                <tr>
                                    <td colSpan="5" style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>No doctors found.</td>
                                </tr>
                            ) : (
                                currentDoctors.map((doc) => {
                                    const st = getStatusStyle(doc.status);
                                    return (
                                        <tr key={doc.id}>
                                            <td>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                                    <ImageWithFallback src={doc.profile_image} alt="" style={{ width: '40px', height: '40px', borderRadius: '50%', objectFit: 'cover' }} />
                                                    <div>
                                                        <div style={{ fontWeight: '600', color: 'var(--text-main)' }}>{formatDoctorName(doc)}</div>
                                                        <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{doc.email}</div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td>{doc.category?.name ? doc.category.name : <span style={{ color: 'var(--text-light)', fontStyle: 'italic', fontSize: '13px' }}>Not specified</span>}</td>
                                            <td>{doc.experience_years ? `${doc.experience_years} years` : <span style={{ color: 'var(--text-light)', fontStyle: 'italic', fontSize: '13px' }}>Not specified</span>}</td>
                                            <td>
                                                <span style={{ backgroundColor: st.bg, color: st.color, padding: '4px 10px', borderRadius: '20px', fontSize: '12px', fontWeight: '600', textTransform: 'capitalize' }}>
                                                    {doc.status || 'Pending'}
                                                </span>
                                            </td>
                                            <td style={{ textAlign: 'right' }}>
                                                <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                                                    <button onClick={() => handleOpenDetails(doc)} className="action-btn" style={{ color: 'var(--text-main)' }} title="View Details" aria-label="View Details"><Eye size={18} /></button>
                                                    
                                                    {doc.status === 'pending' && (
                                                        <>
                                                            <button onClick={() => updateStatus(doc.id, 'approve')} className="action-btn" style={{ color: 'var(--accent-success)' }} title="Approve" aria-label="Approve">
                                                                <CheckCircle size={20} />
                                                            </button>
                                                            <button onClick={() => updateStatus(doc.id, 'reject')} className="action-btn" style={{ color: 'var(--accent-danger)' }} title="Reject" aria-label="Reject">
                                                                <XCircle size={20} />
                                                            </button>
                                                        </>
                                                    )}
                                                    {doc.status === 'active' && (
                                                        <button onClick={() => updateStatus(doc.id, 'deactivate')} className="action-btn" style={{ color: '#F59E0B' }} title="Suspend" aria-label="Suspend">
                                                            <Ban size={18} />
                                                        </button>
                                                    )}
                                                    {(doc.status === 'inactive' || doc.status === 'suspended' || doc.status === 'rejected') && (
                                                        <button onClick={() => updateStatus(doc.id, 'reactivate')} className="action-btn" style={{ color: 'var(--accent-success)' }} title="Reactivate" aria-label="Reactivate">
                                                            <Play size={18} />
                                                        </button>
                                                    )}

                                                    <button onClick={() => handleOpenModal(doc)} className="action-btn" style={{ color: 'var(--primary)' }} title="Edit" aria-label="Edit"><Edit2 size={18} /></button>
                                                    <button onClick={() => handleDelete(doc.id, doc.name)} className="action-btn" style={{ color: 'var(--accent-danger)' }} title="Delete" aria-label="Delete"><Trash2 size={18} /></button>
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })
                            )}
                        </tbody>
                    </table>
                )}
            </div>
            
            {/* Pagination Controls */}
            {!loading && sortedDoctors.length > 0 && (
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '20px', flexWrap: 'wrap', gap: '15px' }}>
                    <div style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
                        Showing <span style={{ fontWeight: '600', color: 'var(--text-main)' }}>{indexOfFirstItem + 1}</span> to <span style={{ fontWeight: '600', color: 'var(--text-main)' }}>{Math.min(indexOfLastItem, sortedDoctors.length)}</span> of <span style={{ fontWeight: '600', color: 'var(--text-main)' }}>{sortedDoctors.length}</span> doctors
                    </div>
                    
                    <div style={{ display: 'flex', gap: '8px' }}>
                        <button 
                            onClick={() => handlePageChange(Math.max(1, currentPage - 1))}
                            disabled={currentPage === 1}
                            style={{ padding: '8px', borderRadius: '8px', border: '1px solid var(--border-color)', background: currentPage === 1 ? '#F1F5F9' : '#fff', color: currentPage === 1 ? 'var(--text-light)' : 'var(--text-main)', cursor: currentPage === 1 ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                        >
                            <ChevronLeft size={16} />
                        </button>
                        
                        {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                            <button
                                key={page}
                                onClick={() => handlePageChange(page)}
                                style={{ padding: '6px 12px', borderRadius: '8px', border: page === currentPage ? '1px solid var(--primary)' : '1px solid var(--border-color)', background: page === currentPage ? 'var(--primary)' : '#fff', color: page === currentPage ? '#fff' : 'var(--text-main)', cursor: 'pointer', fontSize: '13px', fontWeight: '600' }}
                            >
                                {page}
                            </button>
                        ))}

                        <button 
                            onClick={() => handlePageChange(Math.min(totalPages, currentPage + 1))}
                            disabled={currentPage === totalPages}
                            style={{ padding: '8px', borderRadius: '8px', border: '1px solid var(--border-color)', background: currentPage === totalPages ? '#F1F5F9' : '#fff', color: currentPage === totalPages ? 'var(--text-light)' : 'var(--text-main)', cursor: currentPage === totalPages ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                        >
                            <ChevronRight size={16} />
                        </button>
                    </div>
                </div>
            )}
            </div>

            {/* Modal */}
            {isModalOpen && (
                <div className="admin-modal-overlay">
                    <div className="fade-in admin-modal-content">
                        <button onClick={handleCloseModal} style={{ position: 'absolute', top: '20px', right: '20px', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}><X size={20} /></button>
                        <h3 style={{ marginTop: 0, marginBottom: '25px', fontSize: '20px', color: 'var(--text-main)' }}>{isEditMode ? 'Edit Doctor' : 'Add New Doctor'}</h3>
                        <form onSubmit={handleSubmit}>
                            <div style={{ marginBottom: '15px' }}><input type="text" name="name" value={formData.name} onChange={handleInputChange} className="input-field" placeholder="Full Name" required /></div>
                            <div style={{ marginBottom: '15px' }}><input type="email" name="email" value={formData.email} onChange={handleInputChange} className="input-field" placeholder="Email Address" required disabled={isEditMode} /></div>
                            {!isEditMode && <div style={{ marginBottom: '15px' }}><input type="password" name="password" value={formData.password} onChange={handleInputChange} className="input-field" placeholder="Password" required /></div>}
                            <div className="details-grid">
                                <div><input type="text" name="mobile" value={formData.mobile} onChange={handleInputChange} className="input-field" placeholder="Mobile Number" /></div>
                                <div>
                                    <select name="category_id" value={formData.category_id} onChange={handleInputChange} className="input-field" required>
                                        <option value="">Select Specialty</option>
                                        {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                                    </select>
                                </div>
                            </div>
                            <div style={{ marginBottom: '15px' }}>
                                <textarea name="bio" value={formData.bio} onChange={handleInputChange} className="input-field" placeholder="Doctor's Bio" rows="3" style={{ resize: 'vertical' }}></textarea>
                            </div>
                            <div className="details-grid">
                                <div>
                                    <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500', color: 'var(--text-muted)' }}>Profile Image</label>
                                    <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                                        <input type="file" accept="image/*" onChange={handleImageUpload} disabled={isUploading} className="input-field" style={{ flex: 1 }} />
                                        {isUploading && <span style={{ fontSize: '12px', color: 'var(--primary)' }}>Uploading...</span>}
                                    </div>
                                    {formData.profile_image && (
                                        <div style={{ marginTop: '10px' }}>
                                            <ImageWithFallback src={formData.profile_image} style={{ width: '60px', height: '60px', borderRadius: '8px', objectFit: 'cover' }} />
                                        </div>
                                    )}
                                </div>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500', color: 'var(--text-muted)' }}>Document / Certificate</label>
                                    <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                                        <input type="file" accept="image/*,.pdf" onChange={handleDocumentUpload} disabled={isDocUploading} className="input-field" style={{ flex: 1 }} />
                                        {isDocUploading && <span style={{ fontSize: '12px', color: 'var(--primary)' }}>Uploading...</span>}
                                    </div>
                                    {formData.document_image && (
                                        <div style={{ marginTop: '10px', fontSize: '12px', color: 'var(--primary)' }}>
                                            <a href={formData.document_image} target="_blank" rel="noopener noreferrer">View Current Document</a>
                                        </div>
                                    )}
                                </div>
                            </div>
                            <div style={{ display: 'flex', gap: '15px', marginTop: '25px' }}>
                                <button type="button" onClick={handleCloseModal} style={{ flex: 1, padding: '12px', background: '#F1F5F9', border: 'none', borderRadius: '10px', cursor: 'pointer' }}>Cancel</button>
                                <button type="submit" disabled={submitting || isUploading || isDocUploading} className="btn-primary" style={{ flex: 1, padding: '12px', borderRadius: '10px' }}>{submitting ? 'Saving...' : 'Save'}</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Details Modal */}
            {isDetailsModalOpen && selectedDoctor && (
                <div className="admin-modal-overlay">
                    <div className="fade-in admin-modal-content large">
                        <button onClick={handleCloseDetails} style={{ position: 'absolute', top: '20px', right: '20px', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}><X size={20} /></button>
                        <h3 style={{ marginTop: 0, marginBottom: '25px', fontSize: '20px', color: 'var(--text-main)', borderBottom: '1px solid var(--border-color)', paddingBottom: '10px' }}>Doctor Details</h3>
                        
                        <div style={{ display: 'flex', gap: '20px', marginBottom: '20px', alignItems: 'flex-start' }}>
                            <ImageWithFallback src={selectedDoctor.profile_image} style={{ width: '80px', height: '80px', borderRadius: '12px', objectFit: 'cover', border: '1px solid var(--border-color)' }} />
                            <div style={{ flex: 1 }}>
                                <h4 style={{ margin: '0 0 5px 0', fontSize: '18px', color: 'var(--text-main)' }}>{selectedDoctor.name || 'Unknown'}</h4>
                                <div style={{ color: 'var(--text-muted)', fontSize: '14px', marginBottom: '5px' }}>{selectedDoctor.email}</div>
                                <div style={{ color: 'var(--text-muted)', fontSize: '14px' }}>{selectedDoctor.mobile || '-'}</div>
                            </div>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                <button onClick={() => navigate('/admin/appointments', { state: { doctor_id: selectedDoctor.id, doctor_name: selectedDoctor.name } })} style={{ padding: '8px 12px', background: 'var(--primary)', color: '#fff', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '12px', fontWeight: '600' }}>
                                    View Appointments
                                </button>
                                <button onClick={() => navigate('/admin/reviews', { state: { doctor_id: selectedDoctor.id, doctor_name: selectedDoctor.name } })} style={{ padding: '8px 12px', background: '#F1F5F9', color: 'var(--text-main)', border: '1px solid var(--border-color)', borderRadius: '8px', cursor: 'pointer', fontSize: '12px', fontWeight: '600' }}>
                                    View Reviews
                                </button>
                            </div>
                        </div>

                        <div className="details-grid">
                            <div style={{ padding: '12px', background: '#F8FAFC', borderRadius: '10px' }}>
                                <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '5px', textTransform: 'uppercase', fontWeight: '600' }}>Status</div>
                                <span style={{ backgroundColor: selectedDoctor.status === 'active' ? '#D1FAE5' : selectedDoctor.status === 'pending' ? '#FEF3C7' : '#FEE2E2', color: selectedDoctor.status === 'active' ? '#065F46' : selectedDoctor.status === 'pending' ? '#92400E' : '#991B1B', padding: '4px 10px', borderRadius: '20px', fontSize: '12px', fontWeight: '600' }}>
                                    {selectedDoctor.status}
                                </span>
                            </div>
                            <div style={{ padding: '12px', background: '#F8FAFC', borderRadius: '10px' }}>
                                <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '5px', textTransform: 'uppercase', fontWeight: '600' }}>Specialty ID</div>
                                <div style={{ fontSize: '14px', fontWeight: '500', color: 'var(--text-main)' }}>{selectedDoctor.category_id || '-'}</div>
                            </div>
                            <div style={{ padding: '12px', background: '#F8FAFC', borderRadius: '10px' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '12px', color: 'var(--text-muted)', marginBottom: '5px', textTransform: 'uppercase', fontWeight: '600' }}><DollarSign size={14} /> Fee (Per Visit)</div>
                                <div style={{ fontSize: '14px', fontWeight: '500', color: 'var(--text-main)' }}>${selectedDoctor.per_consultation_fee || 0}</div>
                            </div>
                            <div style={{ padding: '12px', background: '#F8FAFC', borderRadius: '10px', border: '1px solid #E2E8F0' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '12px', color: 'var(--primary)', marginBottom: '5px', textTransform: 'uppercase', fontWeight: '600' }}><DollarSign size={14} /> Wallet Balance</div>
                                <div style={{ fontSize: '18px', fontWeight: '700', color: 'var(--primary)' }}>${selectedDoctor.wallet_balance || 0}</div>
                            </div>
                            <div style={{ padding: '12px', background: '#F8FAFC', borderRadius: '10px' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '12px', color: 'var(--text-muted)', marginBottom: '5px', textTransform: 'uppercase', fontWeight: '600' }}><Star size={14} color="#EAB308" /> Rating</div>
                                <div style={{ fontSize: '14px', fontWeight: '500', color: 'var(--text-main)' }}>{selectedDoctor.average_rating || 'N/A'} ({selectedDoctor.total_reviews} reviews)</div>
                            </div>
                            <div style={{ padding: '12px', background: '#F8FAFC', borderRadius: '10px' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '12px', color: 'var(--text-muted)', marginBottom: '5px', textTransform: 'uppercase', fontWeight: '600' }}><FileText size={14} /> Documents</div>
                                {selectedDoctor.document_image ? (
                                    <div 
                                        style={{ marginTop: '10px', cursor: 'zoom-in', borderRadius: '8px', overflow: 'hidden', border: '1px solid var(--border-color)', height: '60px', width: '100px' }}
                                        onClick={() => setZoomedImage(selectedDoctor.document_image)}
                                    >
                                        <ImageWithFallback src={selectedDoctor.document_image} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                    </div>
                                ) : (
                                    <div style={{ fontSize: '14px', color: 'var(--text-muted)' }}>Not Provided</div>
                                )}
                            </div>
                            <div style={{ padding: '12px', background: '#F8FAFC', borderRadius: '10px', gridColumn: '1 / -1' }}>
                                <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '5px', textTransform: 'uppercase', fontWeight: '600' }}>Bio</div>
                                <div style={{ fontSize: '14px', color: 'var(--text-main)', lineHeight: '1.5' }}>{selectedDoctor.bio || 'No bio provided.'}</div>
                            </div>
                        </div>

                        <div style={{ display: 'flex', gap: '10px', marginTop: '20px', paddingTop: '20px', borderTop: '1px solid var(--border-color)', flexWrap: 'wrap' }}>
                            <button onClick={() => { handleCloseDetails(); handleOpenModal(selectedDoctor); }} style={{ flex: 1, padding: '10px', background: '#F1F5F9', color: 'var(--primary)', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: '600', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
                                <Edit2 size={16} /> Edit
                            </button>
                            <button onClick={() => { handleDelete(selectedDoctor.id, selectedDoctor.name); handleCloseDetails(); }} style={{ flex: 1, padding: '10px', background: '#FEE2E2', color: 'var(--accent-danger)', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: '600', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
                                <Trash2 size={16} /> Delete
                            </button>

                            {selectedDoctor.status === 'pending' && (
                                <>
                                    <button onClick={() => { updateStatus(selectedDoctor.id, 'approve'); handleCloseDetails(); }} style={{ flex: 1, padding: '10px', background: '#D1FAE5', color: '#065F46', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: '600', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
                                        <CheckCircle size={16} /> Approve
                                    </button>
                                    <button onClick={() => { updateStatus(selectedDoctor.id, 'reject'); handleCloseDetails(); }} style={{ flex: 1, padding: '10px', background: '#FEE2E2', color: '#991B1B', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: '600', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
                                        <XCircle size={16} /> Reject
                                    </button>
                                </>
                            )}
                            
                            {selectedDoctor.status === 'active' && (
                                <button onClick={() => { updateStatus(selectedDoctor.id, 'deactivate'); handleCloseDetails(); }} style={{ flex: 1, padding: '10px', background: '#FEF3C7', color: '#92400E', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: '600', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
                                    <Ban size={16} /> Deactivate
                                </button>
                            )}

                            {(selectedDoctor.status === 'inactive' || selectedDoctor.status === 'suspended') && (
                                <button onClick={() => { updateStatus(selectedDoctor.id, 'reactivate'); handleCloseDetails(); }} style={{ flex: 1, padding: '10px', background: '#D1FAE5', color: '#065F46', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: '600', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
                                    <CheckCircle size={16} /> Reactivate
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            )}

            {/* Zoomed Image Overlay */}
            {zoomedImage && (
                <div 
                    style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.8)', zIndex: 2000, display: 'flex', justifyContent: 'center', alignItems: 'center', cursor: 'zoom-out' }}
                    onClick={() => setZoomedImage(null)}
                >
                    <img src={zoomedImage} alt="Zoomed Document" style={{ maxWidth: '90%', maxHeight: '90%', objectFit: 'contain', borderRadius: '8px' }} />
                </div>
            )}
        </>
    );
};

export default DoctorsList;
