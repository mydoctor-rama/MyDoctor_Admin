import React, { useEffect, useState } from 'react';
import { config } from '../../../config';
import { ToastContainer, toast } from 'react-toastify';
import { Trash2, Star } from 'lucide-react';
import Loading from '../../../Loading/Loading';

const ReviewsList = () => {
    const [reviews, setReviews] = useState([]);
    const [doctors, setDoctors] = useState([]);
    const [patients, setPatients] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        setLoading(true);
        const token = localStorage.getItem('adminToken');
        if (!token) {
            toast.error("Not authenticated");
            return;
        }
        try {
            const [reviewsRes, doctorsRes, patientsRes] = await Promise.all([
                fetch(`${config.backEndBaseUrl}admin/reviews`, { headers: { 'Authorization': `Bearer ${token}` } }),
                fetch(`${config.backEndBaseUrl}admin/doctors`, { headers: { 'Authorization': `Bearer ${token}` } }),
                fetch(`${config.backEndBaseUrl}admin/patients`, { headers: { 'Authorization': `Bearer ${token}` } })
            ]);

            if (reviewsRes.ok && doctorsRes.ok && patientsRes.ok) {
                const [reviewsData, doctorsData, patientsData] = await Promise.all([
                    reviewsRes.json(),
                    doctorsRes.json(),
                    patientsRes.json()
                ]);
                setReviews(reviewsData);
                setDoctors(doctorsData);
                setPatients(patientsData);
            } else {
                toast.error("Failed to load data");
            }
        } catch (error) {
            console.error(error);
            toast.error("Error fetching data");
        } finally {
            setLoading(false);
        }
    };

    const getDoctorName = (id) => {
        const doc = doctors.find(d => d.id === id);
        return doc ? doc.name || doc.email : `ID: ${id}`;
    };

    const getPatientName = (id) => {
        const pat = patients.find(p => p.id === id);
        return pat ? pat.name || pat.email : `ID: ${id}`;
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this review?")) return;

        const token = localStorage.getItem('adminToken');
        try {
            const response = await fetch(`${config.backEndBaseUrl}admin/reviews/${id}`, {
                method: 'DELETE',
                headers: { 'Authorization': `Bearer ${token}` }
            });
            if (response.ok) {
                toast.success("Review deleted successfully");
                setReviews(reviews.filter(r => r.id !== id));
            } else {
                toast.error("Failed to delete review");
            }
        } catch (error) {
            console.error(error);
            toast.error("Error deleting review");
        }
    };

    const renderStars = (rating) => {
        const stars = [];
        for (let i = 1; i <= 5; i++) {
            stars.push(
                <Star key={i} size={16} color={i <= rating ? '#EAB308' : '#CBD5E1'} fill={i <= rating ? '#EAB308' : 'none'} />
            );
        }
        return <div style={{ display: 'flex', gap: '2px' }}>{stars}</div>;
    };

    return (
        <>
            <ToastContainer position="top-right" autoClose={3000} />
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '15px', marginBottom: '25px' }}>
                <div>
                    <h2 style={{ margin: 0, color: 'var(--text-main)', fontSize: '24px' }}>Reviews</h2>
                    <p style={{ margin: '5px 0 0 0', color: 'var(--text-muted)', fontSize: '14px' }}>Manage patient reviews and feedback</p>
                </div>
            </div>

            <div style={{ background: 'var(--bg-card)', borderRadius: '16px', border: '1px solid var(--border-color)', overflowX: 'auto', boxShadow: 'var(--shadow-sm)' }}>
                {loading ? <Loading message="Loading reviews data..." /> : (
                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <thead>
                            <tr style={{ background: '#F8FAFC', borderBottom: '1px solid var(--border-color)' }}>
                                <th style={{ padding: '16px 20px', textAlign: 'left', color: 'var(--text-muted)', fontWeight: '600', fontSize: '13px', textTransform: 'uppercase' }}>Doctor</th>
                                <th style={{ padding: '16px 20px', textAlign: 'left', color: 'var(--text-muted)', fontWeight: '600', fontSize: '13px', textTransform: 'uppercase' }}>Patient</th>
                                <th style={{ padding: '16px 20px', textAlign: 'left', color: 'var(--text-muted)', fontWeight: '600', fontSize: '13px', textTransform: 'uppercase' }}>Rating</th>
                                <th style={{ padding: '16px 20px', textAlign: 'left', color: 'var(--text-muted)', fontWeight: '600', fontSize: '13px', textTransform: 'uppercase' }}>Comment</th>
                                <th style={{ padding: '16px 20px', textAlign: 'right', color: 'var(--text-muted)', fontWeight: '600', fontSize: '13px', textTransform: 'uppercase' }}>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {reviews.length === 0 ? <tr><td colSpan="5" style={{ padding: '40px', textAlign: 'center' }}>No reviews found.</td></tr> : reviews.map((review) => (
                                <tr key={review.id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                                    <td style={{ padding: '16px 20px', color: 'var(--text-main)', fontWeight: '500' }}>
                                        {getDoctorName(review.doctor_id)}
                                    </td>
                                    <td style={{ padding: '16px 20px', color: 'var(--text-main)' }}>
                                        {getPatientName(review.patient_id)}
                                    </td>
                                    <td style={{ padding: '16px 20px' }}>
                                        {renderStars(review.rating)}
                                    </td>
                                    <td style={{ padding: '16px 20px', color: 'var(--text-muted)', fontSize: '13px', maxWidth: '300px' }}>
                                        {review.comment || '-'}
                                    </td>
                                    <td style={{ padding: '16px 20px', textAlign: 'right' }}>
                                        <button onClick={() => handleDelete(review.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--accent-danger)', padding: '6px' }} title="Delete Review">
                                            <Trash2 size={18} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </>
    );
};
export default ReviewsList;
