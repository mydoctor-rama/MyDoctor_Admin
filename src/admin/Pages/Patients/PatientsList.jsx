import React, { useEffect, useState } from 'react';
import { config } from '../../../config';
import { ToastContainer, toast } from 'react-toastify';
import { CheckCircle, Search, Edit2, Trash2, Plus, X, Ban } from 'lucide-react';
import ImageWithFallback from '../../components/ImageWithFallback/ImageWithFallback';
import Loading from '../../../Loading/Loading';

const PatientsList = () => {
    const [patients, setPatients] = useState([]);
    const [loading, setLoading] = useState(true);

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isEditMode, setIsEditMode] = useState(false);
    const [currentUserId, setCurrentUserId] = useState(null);
    const [formData, setFormData] = useState({ name: '', email: '', password: '', mobile: '', profile_image: '' });
    const [submitting, setSubmitting] = useState(false);
    const [isUploading, setIsUploading] = useState(false);

    useEffect(() => {
        fetchPatients();
    }, []);

    const fetchPatients = async () => {
        try {
            const token = localStorage.getItem('adminToken');
            const response = await fetch(`${config.backEndBaseUrl}admin/patients`, {
                headers: { 'Authorization': `Bearer ${token}` }
            });

            if (response.ok) {
                const data = await response.json();
                setPatients(data);
            } else {
                toast.error("Failed to fetch patients");
            }
        } catch (error) {
            toast.error("Network error");
        } finally {
            setLoading(false);
        }
    };

    const handleOpenModal = (user = null) => {
        if (user) {
            setIsEditMode(true);
            setCurrentUserId(user.id);
            setFormData({ name: user.name || '', email: user.email || '', password: '', mobile: user.mobile || '', profile_image: user.profile_image || '' });
        } else {
            setIsEditMode(false);
            setCurrentUserId(null);
            setFormData({ name: '', email: '', password: '', mobile: '', profile_image: '' });
        }
        setIsModalOpen(true);
    };

    const handleImageUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        setIsUploading(true);
        const formData = new FormData();
        formData.append('file', file);

        try {
            const response = await fetch(`${config.backEndBaseUrl}upload/`, {
                method: 'POST',
                body: formData
            });

            if (response.ok) {
                const data = await response.json();
                setFormData(prev => ({ ...prev, profile_image: data.url }));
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

    const handleCloseModal = () => setIsModalOpen(false);
    const handleInputChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        try {
            const token = localStorage.getItem('adminToken');
            const url = isEditMode ? `${config.backEndBaseUrl}admin/users/${currentUserId}` : `${config.backEndBaseUrl}admin/users`;
            const method = isEditMode ? 'PUT' : 'POST';
            
            const payload = { ...formData, role: 'patient' };
            if (isEditMode) delete payload.email; // Usually don't update email
            if (isEditMode) delete payload.password;
            if (isEditMode) delete payload.role;

            const response = await fetch(url, {
                method,
                headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            if (response.ok) {
                toast.success(`Patient ${isEditMode ? 'updated' : 'created'} successfully!`);
                fetchPatients();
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
        if (window.confirm(`Are you sure you want to completely remove ${name}?`)) {
            try {
                const token = localStorage.getItem('adminToken');
                const response = await fetch(`${config.backEndBaseUrl}admin/users/${id}`, {
                    method: 'DELETE',
                    headers: { 'Authorization': `Bearer ${token}` }
                });

                if (response.ok) {
                    toast.success("Patient deleted");
                    fetchPatients();
                } else {
                    toast.error("Failed to delete");
                }
            } catch (error) {
                toast.error("Network error");
            }
        }
    };

    const handleToggleStatus = async (id, currentStatus) => {
        const action = currentStatus === 'active' ? 'deactivate' : 'reactivate';
        if (!window.confirm(`Are you sure you want to ${action} this patient?`)) return;

        const token = localStorage.getItem('adminToken');
        try {
            const response = await fetch(`${config.backEndBaseUrl}admin/users/${id}/${action}`, {
                method: 'POST',
                headers: { 'Authorization': `Bearer ${token}` }
            });
            if (response.ok) {
                const updatedUser = await response.json();
                toast.success(`Patient ${action}d successfully`);
                setPatients(patients.map(p => p.id === id ? updatedUser : p));
            } else {
                const errData = await response.json();
                toast.error(`Failed to ${action} patient: ${errData.detail || ''}`);
            }
        } catch (error) {
            toast.error(`Error trying to ${action} patient`);
        }
    };

    return (
        <>
            <div className="fade-in">
                <ToastContainer />
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '15px', marginBottom: '30px' }}>
                <div>
                    <h2 style={{ margin: 0, fontSize: '24px', fontWeight: '700' }}>Patients Directory</h2>
                    <p style={{ color: 'var(--text-muted)', marginTop: '5px' }}>Manage all registered patients.</p>
                </div>
                <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap', flex: 1, justifyContent: 'flex-end' }}>
                    <div style={{ display: 'flex', alignItems: 'center', background: '#fff', border: '1px solid var(--border-color)', borderRadius: '12px', padding: '8px 12px', flex: '1 1 200px' }}>
                        <Search size={18} color="var(--text-muted)" />
                        <input type="text" placeholder="Search patients..." style={{ border: 'none', outline: 'none', marginLeft: '10px', fontSize: '14px', width: '100%', background: 'transparent' }} />
                    </div>
                    <button onClick={() => handleOpenModal()} className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 20px' }}>
                        <Plus size={18} /> Add Patient
                    </button>
                </div>
            </div>

            <div style={{ background: 'var(--bg-card)', borderRadius: '16px', border: '1px solid var(--border-color)', overflowX: 'auto', boxShadow: 'var(--shadow-sm)' }}>
                {loading ? <Loading message="Loading patients data..." /> : (
                    <table className="directory-table" style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <thead>
                            <tr style={{ background: '#F8FAFC', borderBottom: '1px solid var(--border-color)' }}>
                                <th style={{ padding: '16px 20px', textAlign: 'left', color: 'var(--text-muted)', fontWeight: '600', fontSize: '13px', textTransform: 'uppercase' }}>Patient</th>
                                <th style={{ padding: '16px 20px', textAlign: 'left', color: 'var(--text-muted)', fontWeight: '600', fontSize: '13px', textTransform: 'uppercase' }}>Mobile</th>
                                <th style={{ padding: '16px 20px', textAlign: 'left', color: 'var(--text-muted)', fontWeight: '600', fontSize: '13px', textTransform: 'uppercase' }}>Status</th>
                                <th style={{ padding: '16px 20px', textAlign: 'right', color: 'var(--text-muted)', fontWeight: '600', fontSize: '13px', textTransform: 'uppercase' }}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {patients.length === 0 ? <tr><td colSpan="4" style={{ padding: '40px', textAlign: 'center' }}>No patients found.</td></tr> : patients.map((user) => (
                                <tr key={user.id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                                    <td style={{ padding: '16px 20px' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                            <ImageWithFallback src={user.profile_image} style={{ width: '40px', height: '40px', borderRadius: '50%', objectFit: 'cover' }} />
                                            <div>
                                                <div style={{ fontWeight: '600', color: 'var(--text-main)' }}>{user.name || 'Unknown'}</div>
                                                <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{user.email}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td style={{ padding: '16px 20px', color: 'var(--text-main)' }}>{user.mobile || '-'}</td>
                                    <td style={{ padding: '16px 20px' }}>
                                        <span style={{ backgroundColor: user.status === 'active' ? '#D1FAE5' : '#FEE2E2', color: user.status === 'active' ? '#065F46' : '#991B1B', padding: '4px 10px', borderRadius: '20px', fontSize: '12px', fontWeight: '600' }}>
                                            {user.status}
                                        </span>
                                    </td>
                                    <td style={{ padding: '16px 20px', textAlign: 'right' }}>
                                        <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: '8px', flexWrap: 'nowrap' }}>
                                            <button onClick={() => handleToggleStatus(user.id, user.status)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: user.status === 'active' ? '#F59E0B' : 'var(--accent-success)', padding: '6px' }} title={user.status === 'active' ? 'Deactivate Patient' : 'Reactivate Patient'}>
                                                {user.status === 'active' ? <Ban size={18} /> : <CheckCircle size={18} />}
                                            </button>
                                            <button onClick={() => handleOpenModal(user)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--primary)', padding: '6px' }} title="Edit"><Edit2 size={18} /></button>
                                            <button onClick={() => handleDelete(user.id, user.name)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--accent-danger)', padding: '6px' }} title="Permanent Delete"><Trash2 size={18} /></button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
            </div>

            {/* Modal */}
            {isModalOpen && (
                <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(15, 23, 42, 0.4)', backdropFilter: 'blur(4px)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000 }}>
                    <div className="fade-in" style={{ background: 'var(--bg-card)', width: '100%', maxWidth: '400px', borderRadius: '20px', padding: '30px', position: 'relative' }}>
                        <button onClick={handleCloseModal} style={{ position: 'absolute', top: '20px', right: '20px', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}><X size={20} /></button>
                        <h3 style={{ marginTop: 0, marginBottom: '25px', fontSize: '20px', color: 'var(--text-main)' }}>{isEditMode ? 'Edit Patient' : 'Add New Patient'}</h3>
                        <form onSubmit={handleSubmit}>
                            <div style={{ marginBottom: '15px' }}><input type="text" name="name" value={formData.name} onChange={handleInputChange} className="input-field" placeholder="Full Name" required /></div>
                            <div style={{ marginBottom: '15px' }}><input type="email" name="email" value={formData.email} onChange={handleInputChange} className="input-field" placeholder="Email Address" required disabled={isEditMode} /></div>
                            {!isEditMode && <div style={{ marginBottom: '15px' }}><input type="password" name="password" value={formData.password} onChange={handleInputChange} className="input-field" placeholder="Password" required /></div>}
                            <div style={{ marginBottom: '15px' }}><input type="text" name="mobile" value={formData.mobile} onChange={handleInputChange} className="input-field" placeholder="Mobile Number" /></div>
                            <div style={{ marginBottom: '25px' }}>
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
                            <div style={{ display: 'flex', gap: '15px' }}>
                                <button type="button" onClick={handleCloseModal} style={{ flex: 1, padding: '12px', background: '#F1F5F9', border: 'none', borderRadius: '10px', cursor: 'pointer' }}>Cancel</button>
                                <button type="submit" disabled={submitting || isUploading} className="btn-primary" style={{ flex: 1, padding: '12px', borderRadius: '10px' }}>{submitting ? 'Saving...' : 'Save'}</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </>
    );
};
export default PatientsList;
