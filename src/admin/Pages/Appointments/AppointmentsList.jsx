import React, { useEffect, useState } from 'react';
import { config } from '../../../config';
import { ToastContainer, toast } from 'react-toastify';
import { Search, Edit2, Trash2, Plus, X, Calendar, Clock } from 'lucide-react';
import Loading from '../../../Loading/Loading';

const AppointmentsList = () => {
    const [appointments, setAppointments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [doctors, setDoctors] = useState([]);
    const [patients, setPatients] = useState([]);

    // Modal State
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isEditMode, setIsEditMode] = useState(false);
    const [currentApptId, setCurrentApptId] = useState(null);
    const [formData, setFormData] = useState({ patient_id: '', doctor_id: '', date: '', start_time: '', end_time: '', fee_paid: '', status: 'booked' });
    const [submitting, setSubmitting] = useState(false);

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

    const getStatusColor = (status) => {
        switch (status) {
            case 'completed': return { bg: '#D1FAE5', text: '#065F46' };
            case 'in_progress': return { bg: '#DBEAFE', text: '#1E40AF' };
            case 'cancelled': return { bg: '#FEE2E2', text: '#991B1B' };
            default: return { bg: '#FEF3C7', text: '#92400E' }; // booked
        }
    };

    return (
        <>
            <div className="fade-in">
                <ToastContainer />
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '15px', marginBottom: '30px' }}>
                <div>
                    <h2 style={{ margin: 0, fontSize: '24px', fontWeight: '700' }}>Appointments</h2>
                    <p style={{ color: 'var(--text-muted)', marginTop: '5px' }}>Manage all doctor appointments and schedules.</p>
                </div>
                <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap', flex: 1, justifyContent: 'flex-end' }}>
                    <div style={{ display: 'flex', alignItems: 'center', background: '#fff', border: '1px solid var(--border-color)', borderRadius: '12px', padding: '8px 12px', flex: '1 1 200px' }}>
                        <Search size={18} color="var(--text-muted)" />
                        <input type="text" placeholder="Search appointments..." style={{ border: 'none', outline: 'none', marginLeft: '10px', fontSize: '14px', width: '100%', background: 'transparent' }} />
                    </div>
                    <button onClick={() => handleOpenModal()} className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 20px' }}>
                        <Plus size={18} /> New Appointment
                    </button>
                </div>
            </div>

            <div style={{ background: 'var(--bg-card)', borderRadius: '16px', border: '1px solid var(--border-color)', overflowX: 'auto', boxShadow: 'var(--shadow-sm)' }}>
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
                            {appointments.length === 0 ? <tr><td colSpan="4" style={{ padding: '40px', textAlign: 'center' }}>No appointments found.</td></tr> : appointments.map((appt) => (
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
                                        <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: '8px', flexWrap: 'nowrap' }}>
                                            <button onClick={() => handleOpenModal(appt)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--primary)', padding: '6px' }}><Edit2 size={18} /></button>
                                            <button onClick={() => handleDelete(appt.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--accent-danger)', padding: '6px' }}><Trash2 size={18} /></button>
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
                    <div className="fade-in" style={{ background: 'var(--bg-card)', width: '100%', maxWidth: '500px', borderRadius: '20px', padding: '30px', position: 'relative' }}>
                        <button onClick={handleCloseModal} style={{ position: 'absolute', top: '20px', right: '20px', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}><X size={20} /></button>
                        <h3 style={{ marginTop: 0, marginBottom: '25px', fontSize: '20px', color: 'var(--text-main)' }}>{isEditMode ? 'Edit Appointment' : 'New Appointment'}</h3>
                        <form onSubmit={handleSubmit}>
                            <div style={{ display: 'flex', gap: '15px', marginBottom: '15px' }}>
                                <div style={{ flex: 1 }}>
                                    <label style={{ display: 'block', marginBottom: '8px', fontSize: '13px', fontWeight: '500', color: 'var(--text-muted)' }}>Patient</label>
                                    <select name="patient_id" value={formData.patient_id} onChange={handleInputChange} className="input-field" required disabled={isEditMode}>
                                        <option value="">Select Patient</option>
                                        {patients.map(p => <option key={p.id} value={p.id}>{p.name || p.email}</option>)}
                                    </select>
                                </div>
                                <div style={{ flex: 1 }}>
                                    <label style={{ display: 'block', marginBottom: '8px', fontSize: '13px', fontWeight: '500', color: 'var(--text-muted)' }}>Doctor</label>
                                    <select name="doctor_id" value={formData.doctor_id} onChange={handleInputChange} className="input-field" required disabled={isEditMode}>
                                        <option value="">Select Doctor</option>
                                        {doctors.map(d => <option key={d.id} value={d.id}>{d.name || d.email}</option>)}
                                    </select>
                                </div>
                            </div>
                            
                            <div style={{ display: 'flex', gap: '15px', marginBottom: '15px' }}>
                                <div style={{ flex: 1 }}>
                                    <label style={{ display: 'block', marginBottom: '8px', fontSize: '13px', fontWeight: '500', color: 'var(--text-muted)' }}>Date</label>
                                    <input type="date" name="date" value={formData.date} onChange={handleInputChange} className="input-field" required />
                                </div>
                                <div style={{ flex: 1 }}>
                                    <label style={{ display: 'block', marginBottom: '8px', fontSize: '13px', fontWeight: '500', color: 'var(--text-muted)' }}>Status</label>
                                    <select name="status" value={formData.status} onChange={handleInputChange} className="input-field" required>
                                        <option value="booked">Booked</option>
                                        <option value="in_progress">In Progress</option>
                                        <option value="completed">Completed</option>
                                        <option value="cancelled">Cancelled</option>
                                    </select>
                                </div>
                            </div>

                            <div style={{ display: 'flex', gap: '15px', marginBottom: '25px' }}>
                                <div style={{ flex: 1 }}>
                                    <label style={{ display: 'block', marginBottom: '8px', fontSize: '13px', fontWeight: '500', color: 'var(--text-muted)' }}>Start Time</label>
                                    <input type="time" name="start_time" value={formData.start_time} onChange={handleInputChange} className="input-field" required />
                                </div>
                                <div style={{ flex: 1 }}>
                                    <label style={{ display: 'block', marginBottom: '8px', fontSize: '13px', fontWeight: '500', color: 'var(--text-muted)' }}>End Time</label>
                                    <input type="time" name="end_time" value={formData.end_time} onChange={handleInputChange} className="input-field" required />
                                </div>
                                    <div style={{ flex: 1 }}>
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
        </>
    );
};
export default AppointmentsList;
