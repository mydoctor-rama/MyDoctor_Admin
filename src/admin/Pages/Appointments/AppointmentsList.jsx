import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { config } from '../../../config';
import { ToastContainer, toast } from 'react-toastify';
import { Search, Edit2, Trash2, Plus, X, Calendar, Clock, Eye, CheckCircle, Ban, RefreshCcw } from 'lucide-react';
import Loading from '../../../Loading/Loading';

const AppointmentsList = () => {
    const [appointments, setAppointments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [doctors, setDoctors] = useState([]);
    const [patients, setPatients] = useState([]);
    
    const location = useLocation();
    const [filterConfig, setFilterConfig] = useState(location.state || null);

    // Modal State
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isEditMode, setIsEditMode] = useState(false);
    const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
    const [selectedAppt, setSelectedAppt] = useState(null);
    const [currentApptId, setCurrentApptId] = useState(null);
    const [formData, setFormData] = useState({ patient_id: '', doctor_id: '', date: '', start_time: '', end_time: '', fee_paid: '', status: 'booked' });
    const [submitting, setSubmitting] = useState(false);
    
    const [meetingLogs, setMeetingLogs] = useState([]);
    const [logsLoading, setLogsLoading] = useState(false);

    useEffect(() => {
        fetchAppointments();
        fetchUsers();
    }, []);

    const fetchAppointments = async () => {
        try {
            const token = localStorage.getItem('adminToken');
            const response = await fetch(`${config.backEndBaseUrl}admin/appointments`, {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            if (response.ok) {
                const data = await response.json();
                setAppointments(data);
            }
        } catch (error) {
            toast.error("Network error");
        } finally {
            setLoading(false);
        }
    };

    const fetchUsers = async () => {
        try {
            const token = localStorage.getItem('adminToken');
            const [docsRes, patsRes] = await Promise.all([
                fetch(`${config.backEndBaseUrl}admin/doctors`, { headers: { 'Authorization': `Bearer ${token}` } }),
                fetch(`${config.backEndBaseUrl}admin/patients`, { headers: { 'Authorization': `Bearer ${token}` } })
            ]);
            
            if (docsRes.ok) setDoctors(await docsRes.json());
            if (patsRes.ok) setPatients(await patsRes.json());
        } catch (error) {
            console.error("Error fetching users");
        }
    };

    const handleOpenModal = (appt = null) => {
        if (appt) {
            setIsEditMode(true);
            setCurrentApptId(appt.id);
            setFormData({
                patient_id: appt.patient_id || '',
                doctor_id: appt.doctor_id || '',
                date: appt.date || '',
                start_time: appt.start_time || '',
                end_time: appt.end_time || '',
                fee_paid: appt.fee_paid || '',
                status: appt.status || 'booked'
            });
        } else {
            setIsEditMode(false);
            setCurrentApptId(null);
            setFormData({ patient_id: '', doctor_id: '', date: '', start_time: '', end_time: '', fee_paid: '', status: 'booked' });
        }
        setIsModalOpen(true);
    };

    const handleCloseModal = () => setIsModalOpen(false);
    
    const handleOpenDetails = async (appt) => {
        setSelectedAppt(appt);
        setIsDetailsModalOpen(true);
        setMeetingLogs([]);
        if (appt.status === 'in_progress' || appt.status === 'completed') {
            setLogsLoading(true);
            try {
                const token = localStorage.getItem('adminToken');
                const response = await fetch(`${config.backEndBaseUrl}appointments/${appt.id}/logs`, {
                    headers: { 'Authorization': `Bearer ${token}` }
                });
                if (response.ok) {
                    const data = await response.json();
                    if (Array.isArray(data)) setMeetingLogs(data);
                }
            } catch (error) {
                console.error("Error fetching logs", error);
            } finally {
                setLogsLoading(false);
            }
        }
    };
    
    const handleCloseDetails = () => {
        setIsDetailsModalOpen(false);
        setSelectedAppt(null);
    };

    const handleInputChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        try {
            const token = localStorage.getItem('adminToken');
            const url = isEditMode ? `${config.backEndBaseUrl}admin/appointments/${currentApptId}` : `${config.backEndBaseUrl}admin/appointments`;
            const method = isEditMode ? 'PUT' : 'POST';
            
            const payload = { ...formData };
            if (isEditMode) {
                delete payload.patient_id;
                delete payload.doctor_id;
                delete payload.fee_paid;
            } else {
                if (payload.patient_id) payload.patient_id = parseInt(payload.patient_id);
                if (payload.doctor_id) payload.doctor_id = parseInt(payload.doctor_id);
                if (payload.fee_paid) payload.fee_paid = parseFloat(payload.fee_paid);
            }

            const response = await fetch(url, {
                method,
                headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            if (response.ok) {
                toast.success(`Appointment ${isEditMode ? 'updated' : 'created'}!`);
                fetchAppointments();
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

    const handleDelete = async (id) => {
        if (window.confirm(`Are you sure you want to permanently delete appointment #${id}?`)) {
            try {
                const token = localStorage.getItem('adminToken');
                const response = await fetch(`${config.backEndBaseUrl}admin/appointments/${id}`, {
                    method: 'DELETE',
                    headers: { 'Authorization': `Bearer ${token}` }
                });
                if (response.ok) {
                    toast.success("Appointment deleted");
                    fetchAppointments();
                } else {
                    toast.error("Failed to delete");
                }
            } catch (error) {
                toast.error("Network error");
            }
        }
    };

    const updateStatusOnly = async (id, newStatus) => {
        try {
            const token = localStorage.getItem('adminToken');
            const response = await fetch(`${config.backEndBaseUrl}admin/appointments/${id}`, {
                method: 'PUT',
                headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' },
                body: JSON.stringify({ status: newStatus })
            });
            if (response.ok) {
                toast.success(`Status updated to ${newStatus}`);
                fetchAppointments();
                if (isDetailsModalOpen && selectedAppt) {
                    setSelectedAppt({ ...selectedAppt, status: newStatus });
                }
            } else {
                toast.error("Failed to update status");
            }
        } catch (error) {
            toast.error("Network error");
        }
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'completed': return { bg: '#D1FAE5', text: '#065F46' };
            case 'in_progress': return { bg: '#DBEAFE', text: '#1E40AF' };
            case 'cancelled': return { bg: '#FEE2E2', text: '#991B1B' };
            default: return { bg: '#FEF3C7', text: '#92400E' }; // booked
        }
    };

    const displayedAppointments = filterConfig 
        ? appointments.filter(a => {
            if (filterConfig.doctor_id && a.doctor_id !== filterConfig.doctor_id) return false;
            if (filterConfig.patient_id && a.patient_id !== filterConfig.patient_id) return false;
            return true;
        }) 
        : appointments;

    const calculateDurations = (logs) => {
        if (!logs || logs.length === 0) return [];
        const usersData = {};
        logs.forEach(log => {
            if (!usersData[log.user_id]) {
                usersData[log.user_id] = { user: log.user, events: [], totalMs: 0 };
            }
            usersData[log.user_id].events.push(log);
        });

        Object.values(usersData).forEach(userData => {
            let joinedTime = null;
            userData.events.forEach(event => {
                if (event.action === 'joined') {
                    if (!joinedTime) joinedTime = new Date(event.timestamp);
                } else if (event.action === 'left') {
                    if (joinedTime) {
                        userData.totalMs += (new Date(event.timestamp) - joinedTime);
                        joinedTime = null;
                    }
                }
            });
            if (joinedTime && selectedAppt?.status === 'in_progress') {
                userData.totalMs += (new Date() - joinedTime);
            }
        });

        return Object.values(usersData).map(u => {
            const totalSecs = Math.floor(u.totalMs / 1000);
            const mins = Math.floor(totalSecs / 60);
            const secs = totalSecs % 60;
            return {
                id: u.user ? u.user.id : u.user_id,
                name: u.user ? u.user.name : `User ${u.user_id}`,
                role: u.user ? u.user.role : '',
                duration: `${mins}m ${secs}s`
            };
        });
    };

    return (
        <>
            <div className="fade-in">
                <ToastContainer />
            <div className="admin-header-row">
                <div>
                    <h2 style={{ margin: 0, fontSize: '24px', fontWeight: '700' }}>Appointments</h2>
                    <p style={{ color: 'var(--text-muted)', marginTop: '5px' }}>Manage all doctor appointments and schedules.</p>
                </div>
                <div className="admin-header-actions">
                    <div style={{ display: 'flex', alignItems: 'center', background: '#fff', border: '1px solid var(--border-color)', borderRadius: '12px', padding: '8px 12px', flex: '1 1 200px' }}>
                        <Search size={18} color="var(--text-muted)" />
                        <input type="text" placeholder="Search appointments..." style={{ border: 'none', outline: 'none', marginLeft: '10px', fontSize: '14px', width: '100%', background: 'transparent' }} />
                    </div>
                    <button onClick={() => handleOpenModal()} className="btn-primary" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', padding: '10px 20px' }}>
                        <Plus size={18} /> New Appointment
                    </button>
                </div>
            </div>

            {filterConfig && (
                <div style={{ background: '#E0F2FE', color: '#0369A1', padding: '12px 20px', borderRadius: '10px', marginBottom: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontWeight: '500' }}>
                    <span>Showing appointments for {filterConfig.doctor_name || filterConfig.patient_name || 'selected user'}</span>
                    <button onClick={() => setFilterConfig(null)} style={{ background: 'none', border: 'none', color: '#0369A1', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px', fontWeight: '600' }}><X size={16} /> Clear Filter</button>
                </div>
            )}

            <div className="table-responsive-container">
                {loading ? <Loading message="Loading appointments data..." /> : (
                    <table className="appointments-table" style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <thead>
                            <tr style={{ background: '#F8FAFC', borderBottom: '1px solid var(--border-color)' }}>
                                <th style={{ padding: '16px 20px', textAlign: 'left', color: 'var(--text-muted)', fontWeight: '600', fontSize: '13px', textTransform: 'uppercase' }}>Patient & Doctor</th>
                                <th style={{ padding: '16px 20px', textAlign: 'left', color: 'var(--text-muted)', fontWeight: '600', fontSize: '13px', textTransform: 'uppercase' }}>Date & Time</th>
                                <th style={{ padding: '16px 20px', textAlign: 'left', color: 'var(--text-muted)', fontWeight: '600', fontSize: '13px', textTransform: 'uppercase' }}>Status</th>
                                <th style={{ padding: '16px 20px', textAlign: 'right', color: 'var(--text-muted)', fontWeight: '600', fontSize: '13px', textTransform: 'uppercase' }}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {displayedAppointments.length === 0 ? <tr><td colSpan="4" style={{ padding: '40px', textAlign: 'center' }}>No appointments found.</td></tr> : displayedAppointments.map((appt) => (
                                <tr key={appt.id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                                    <td style={{ padding: '16px 20px' }}>
                                        <div style={{ fontWeight: '600', color: 'var(--text-main)', marginBottom: '4px' }}>P: {appt.patient_name || 'Unknown'}</div>
                                        <div style={{ fontSize: '13px', color: 'var(--text-muted)' }}>D: {appt.doctor_name || 'Unknown'}</div>
                                    </td>
                                    <td style={{ padding: '16px 20px' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-main)', marginBottom: '4px' }}><Calendar size={14} /> {appt.date}</div>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', color: 'var(--text-muted)' }}><Clock size={14} /> {appt.start_time} - {appt.end_time}</div>
                                    </td>
                                    <td style={{ padding: '16px 20px' }}>
                                        <span style={{ backgroundColor: getStatusColor(appt.status).bg, color: getStatusColor(appt.status).text, padding: '4px 10px', borderRadius: '20px', fontSize: '12px', fontWeight: '600' }}>
                                            {(appt.status || 'booked').replace('_', ' ').toUpperCase()}
                                        </span>
                                    </td>
                                    <td style={{ padding: '16px 20px', textAlign: 'right' }}>
                                        <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                                            <button onClick={() => handleOpenDetails(appt)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-main)', padding: '6px' }} title="View Details"><Eye size={18} /></button>
                                            <button onClick={() => handleOpenModal(appt)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--primary)', padding: '6px' }} title="Edit"><Edit2 size={18} /></button>
                                            <button onClick={() => handleDelete(appt.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--accent-danger)', padding: '6px' }} title="Delete"><Trash2 size={18} /></button>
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
                <div className="admin-modal-overlay">
                    <div className="fade-in admin-modal-content large">
                        <button onClick={handleCloseModal} style={{ position: 'absolute', top: '20px', right: '20px', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}><X size={20} /></button>
                        <h3 style={{ marginTop: 0, marginBottom: '25px', fontSize: '20px', color: 'var(--text-main)' }}>{isEditMode ? 'Edit Appointment' : 'New Appointment'}</h3>
                        <form onSubmit={handleSubmit}>
                            <div className="details-grid">
                                <div>
                                    <label style={{ display: 'block', marginBottom: '8px', fontSize: '13px', fontWeight: '500', color: 'var(--text-muted)' }}>Patient</label>
                                    <select name="patient_id" value={formData.patient_id} onChange={handleInputChange} className="input-field" required disabled={isEditMode}>
                                        <option value="">Select Patient</option>
                                        {patients.map(p => <option key={p.id} value={p.id}>{p.name || p.email}</option>)}
                                    </select>
                                </div>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '8px', fontSize: '13px', fontWeight: '500', color: 'var(--text-muted)' }}>Doctor</label>
                                    <select name="doctor_id" value={formData.doctor_id} onChange={handleInputChange} className="input-field" required disabled={isEditMode}>
                                        <option value="">Select Doctor</option>
                                        {doctors.map(d => <option key={d.id} value={d.id}>{d.name || d.email}</option>)}
                                    </select>
                                </div>
                            </div>
                            
                            <div className="details-grid">
                                <div>
                                    <label style={{ display: 'block', marginBottom: '8px', fontSize: '13px', fontWeight: '500', color: 'var(--text-muted)' }}>Date</label>
                                    <input type="date" name="date" value={formData.date} onChange={handleInputChange} className="input-field" required />
                                </div>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '8px', fontSize: '13px', fontWeight: '500', color: 'var(--text-muted)' }}>Status</label>
                                    <select name="status" value={formData.status} onChange={handleInputChange} className="input-field" required>
                                        <option value="booked">Booked</option>
                                        <option value="in_progress">In Progress</option>
                                        <option value="completed">Completed</option>
                                        <option value="cancelled">Cancelled</option>
                                    </select>
                                </div>
                            </div>

                            <div className="details-grid">
                                <div>
                                    <label style={{ display: 'block', marginBottom: '8px', fontSize: '13px', fontWeight: '500', color: 'var(--text-muted)' }}>Start Time</label>
                                    <input type="time" name="start_time" value={formData.start_time} onChange={handleInputChange} className="input-field" required />
                                </div>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '8px', fontSize: '13px', fontWeight: '500', color: 'var(--text-muted)' }}>End Time</label>
                                    <input type="time" name="end_time" value={formData.end_time} onChange={handleInputChange} className="input-field" required />
                                </div>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '8px', fontSize: '13px', fontWeight: '500', color: 'var(--text-muted)' }}>Fee Paid</label>
                                    <input type="number" step="0.01" name="fee_paid" value={formData.fee_paid} onChange={handleInputChange} className="input-field" required disabled={isEditMode} />
                                </div>
                            </div>

                            <div style={{ display: 'flex', gap: '15px' }}>
                                <button type="button" onClick={handleCloseModal} style={{ flex: 1, padding: '12px', background: '#F1F5F9', border: 'none', borderRadius: '10px', cursor: 'pointer' }}>Cancel</button>
                                <button type="submit" disabled={submitting} className="btn-primary" style={{ flex: 1, padding: '12px', borderRadius: '10px' }}>{submitting ? 'Saving...' : 'Save'}</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Details Modal */}
            {isDetailsModalOpen && selectedAppt && (
                <div className="admin-modal-overlay">
                    <div className="fade-in admin-modal-content large">
                        <button onClick={handleCloseDetails} style={{ position: 'absolute', top: '20px', right: '20px', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}><X size={20} /></button>
                        <h3 style={{ marginTop: 0, marginBottom: '25px', fontSize: '20px', color: 'var(--text-main)', borderBottom: '1px solid var(--border-color)', paddingBottom: '10px' }}>Appointment Details</h3>
                        
                        <div className="details-grid" style={{ marginBottom: '20px' }}>
                            <div style={{ padding: '12px', background: '#F8FAFC', borderRadius: '10px' }}>
                                <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '5px', textTransform: 'uppercase', fontWeight: '600' }}>Patient</div>
                                <div style={{ fontSize: '15px', fontWeight: '600', color: 'var(--text-main)' }}>{selectedAppt.patient_name || 'Unknown'}</div>
                            </div>
                            <div style={{ padding: '12px', background: '#F8FAFC', borderRadius: '10px' }}>
                                <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '5px', textTransform: 'uppercase', fontWeight: '600' }}>Doctor</div>
                                <div style={{ fontSize: '15px', fontWeight: '600', color: 'var(--text-main)' }}>{selectedAppt.doctor_name || 'Unknown'}</div>
                            </div>
                            <div style={{ padding: '12px', background: '#F8FAFC', borderRadius: '10px' }}>
                                <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '5px', textTransform: 'uppercase', fontWeight: '600' }}>Date & Time</div>
                                <div style={{ fontSize: '14px', color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '5px', marginBottom: '4px' }}><Calendar size={14} /> {selectedAppt.date}</div>
                                <div style={{ fontSize: '14px', color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '5px' }}><Clock size={14} /> {selectedAppt.start_time} - {selectedAppt.end_time}</div>
                            </div>
                            <div style={{ padding: '12px', background: '#F8FAFC', borderRadius: '10px' }}>
                                <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '5px', textTransform: 'uppercase', fontWeight: '600' }}>Status</div>
                                <span style={{ backgroundColor: getStatusColor(selectedAppt.status).bg, color: getStatusColor(selectedAppt.status).text, padding: '4px 10px', borderRadius: '20px', fontSize: '12px', fontWeight: '600' }}>
                                    {(selectedAppt.status || 'booked').replace('_', ' ').toUpperCase()}
                                </span>
                            </div>
                            <div style={{ padding: '12px', background: '#F8FAFC', borderRadius: '10px' }}>
                                <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '5px', textTransform: 'uppercase', fontWeight: '600' }}>Fee Paid</div>
                                <div style={{ fontSize: '16px', fontWeight: '700', color: 'var(--text-main)' }}>${selectedAppt.fee_paid || 0}</div>
                            </div>
                        </div>

                        {(selectedAppt.status === 'completed' || selectedAppt.status === 'in_progress') && (
                            <div style={{ marginBottom: '20px', border: '1px solid var(--border-color)', borderRadius: '10px', overflow: 'hidden' }}>
                                <div style={{ background: '#F8FAFC', padding: '12px 15px', fontWeight: '600', color: 'var(--text-main)', borderBottom: '1px solid var(--border-color)' }}>
                                    Meeting Attendance & Durations
                                </div>
                                <div style={{ padding: '15px' }}>
                                    {logsLoading ? (
                                        <div style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Loading meeting logs...</div>
                                    ) : meetingLogs.length > 0 ? (
                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                                            {calculateDurations(meetingLogs).map(user => (
                                                <div key={user.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#F1F5F9', padding: '10px 15px', borderRadius: '8px' }}>
                                                    <div>
                                                        <div style={{ fontWeight: '600', color: 'var(--text-main)', fontSize: '14px' }}>{user.name}</div>
                                                        <div style={{ fontSize: '12px', color: 'var(--text-muted)', textTransform: 'capitalize' }}>{user.role}</div>
                                                    </div>
                                                    <div style={{ fontWeight: '700', color: 'var(--primary)' }}>
                                                        {user.duration}
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <div style={{ fontSize: '13px', color: 'var(--text-muted)' }}>No logs found for this meeting.</div>
                                    )}
                                </div>
                            </div>
                        )}

                        <div style={{ display: 'flex', gap: '10px', marginTop: '20px', paddingTop: '20px', borderTop: '1px solid var(--border-color)', flexWrap: 'wrap' }}>
                            <button onClick={() => { handleCloseDetails(); handleOpenModal(selectedAppt); }} style={{ flex: 1, padding: '10px', background: '#F1F5F9', color: 'var(--primary)', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: '600', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
                                <Edit2 size={16} /> Edit
                            </button>
                            <button onClick={() => { handleDelete(selectedAppt.id); handleCloseDetails(); }} style={{ flex: 1, padding: '10px', background: '#FEE2E2', color: 'var(--accent-danger)', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: '600', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
                                <Trash2 size={16} /> Delete
                            </button>
                            
                            {selectedAppt.status === 'booked' && (
                                <button onClick={() => updateStatusOnly(selectedAppt.id, 'in_progress')} style={{ flex: 1, padding: '10px', background: '#DBEAFE', color: '#1E40AF', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: '600', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
                                    <RefreshCcw size={16} /> Start
                                </button>
                            )}

                            {(selectedAppt.status === 'booked' || selectedAppt.status === 'in_progress') && (
                                <button onClick={() => updateStatusOnly(selectedAppt.id, 'completed')} style={{ flex: 1, padding: '10px', background: '#D1FAE5', color: '#065F46', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: '600', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
                                    <CheckCircle size={16} /> Complete
                                </button>
                            )}
                            
                            {(selectedAppt.status === 'booked' || selectedAppt.status === 'in_progress') && (
                                <button onClick={() => updateStatusOnly(selectedAppt.id, 'cancelled')} style={{ flex: 1, padding: '10px', background: '#FEE2E2', color: '#991B1B', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: '600', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
                                    <Ban size={16} /> Cancel
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};
export default AppointmentsList;
