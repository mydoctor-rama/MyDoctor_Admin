import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { config } from '../../../config';
import { ToastContainer, toast } from 'react-toastify';
import { Users, UserPlus, Calendar, Activity, Edit2, X, DollarSign } from 'lucide-react';
import Loading from '../../../Loading/Loading';

const Dashboard = () => {
    const [stats, setStats] = useState({
        total_doctors: 0,
        pending_doctors: 0,
        total_patients: 0,
        total_appointments: 0,
        today_appointments: 0,
        total_revenue: 0,
        total_reviews: 0,
        recent_activity: []
    });
    const [loading, setLoading] = useState(true);
    
    // Platform Fee State
    const [platformFee, setPlatformFee] = useState(0);
    const [isFeeModalOpen, setIsFeeModalOpen] = useState(false);
    const [newFee, setNewFee] = useState("");
    const [submittingFee, setSubmittingFee] = useState(false);

    const navigate = useNavigate();

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                const token = localStorage.getItem('adminToken');
                if (!token) return;

                const response = await fetch(`${config.backEndBaseUrl}admin/dashboard`, {
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                });
                
                if (response.ok) {
                    const data = await response.json();
                    setStats({
                        total_doctors: data.users?.total_doctors || 0,
                        pending_doctors: data.users?.pending_doctors || 0,
                        total_patients: data.users?.total_patients || 0,
                        total_appointments: data.appointments?.total || 0,
                        today_appointments: data.appointments?.today || 0,
                        total_revenue: data.revenue?.total_revenue || 0,
                        total_reviews: data.reviews?.total || 0,
                        recent_activity: []
                    });
                } else {
                    setStats({ total_doctors: 0, pending_doctors: 0, total_patients: 0, total_appointments: 0, today_appointments: 0, total_revenue: 0, total_reviews: 0 });
                }
            } catch (error) {
                console.error("Dashboard error:", error);
                setStats({ total_doctors: 0, pending_doctors: 0, total_patients: 0, total_appointments: 0, today_appointments: 0, total_revenue: 0, total_reviews: 0 });
            } finally {
                setLoading(false);
            }
        };

        const fetchPlatformFee = async () => {
            try {
                const response = await fetch(`${config.backEndBaseUrl}settings/platform-fee`);
                if (response.ok) {
                    const data = await response.json();
                    setPlatformFee(data.fee || 0);
                    setNewFee(data.fee || 0);
                }
            } catch (error) {
                console.error("Error fetching platform fee", error);
            }
        };

        fetchDashboardData();
        fetchPlatformFee();
    }, []);

    const handleUpdateFee = async (e) => {
        e.preventDefault();
        if (newFee === "") return;
        setSubmittingFee(true);
        try {
            const token = localStorage.getItem('adminToken');
            const response = await fetch(`${config.backEndBaseUrl}settings/platform-fee`, {
                method: 'POST',
                headers: { 
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ fee: parseFloat(newFee) })
            });

            if (response.ok) {
                const data = await response.json();
                setPlatformFee(data.fee);
                toast.success("Platform fee updated successfully!");
                setIsFeeModalOpen(false);
            } else {
                toast.error("Failed to update platform fee");
            }
        } catch (error) {
            toast.error("Network error");
        } finally {
            setSubmittingFee(false);
        }
    };

    const StatCard = ({ title, value, icon, color, delay, onClick, actionIcon }) => (
        <div className="stat-card fade-in" style={{ animationDelay: delay, borderLeft: `4px solid ${color}`, cursor: onClick ? 'pointer' : 'default', position: 'relative' }} onClick={onClick}>
            <div>
                <div className="stat-card-title">{title}</div>
                <div className="stat-card-value" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    {value} 
                    {actionIcon && <span style={{ color: 'var(--text-muted)', display: 'flex', alignItems: 'center' }}>{actionIcon}</span>}
                </div>
            </div>
            <div className="stat-card-icon-wrapper" style={{ backgroundColor: `${color}15`, color: color }}>
                {icon}
            </div>
        </div>
    );

    return (
        <div className="fade-in">
            <ToastContainer />
            <div className="admin-header-row" style={{ marginBottom: '40px' }}>
                <div>
                    <h2 style={{ margin: 0, fontSize: '28px', fontWeight: '700' }}>Dashboard Overview</h2>
                    <p style={{ color: 'var(--text-muted)', marginTop: '5px' }}>Welcome back to the Admin Portal.</p>
                </div>
            </div>
            
            {loading ? <Loading message="Loading dashboard data..." /> : (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '24px' }}>
                    <StatCard title="Total Doctors" value={stats.total_doctors} icon={<UserPlus size={28} />} color="var(--accent-success)" delay="0.1s" onClick={() => navigate('/admin/doctors')} />
                    <StatCard title="Pending Doctors" value={stats.pending_doctors} icon={<UserPlus size={28} />} color="var(--accent-warning)" delay="0.2s" onClick={() => navigate('/admin/doctors')} />
                    <StatCard title="Total Patients" value={stats.total_patients} icon={<Users size={28} />} color="var(--accent-info)" delay="0.3s" onClick={() => navigate('/admin/patients')} />
                    
                    <StatCard title="Total Appointments" value={stats.total_appointments} icon={<Calendar size={28} />} color="var(--primary)" delay="0.4s" onClick={() => navigate('/admin/appointments')} />
                    <StatCard title="Today's Appointments" value={stats.today_appointments} icon={<Calendar size={28} />} color="#8B5CF6" delay="0.5s" onClick={() => navigate('/admin/appointments')} />
                    
                    <StatCard title="Total Revenue" value={`$${stats.total_revenue}`} icon={<Activity size={28} />} color="var(--accent-success)" delay="0.6s" />
                    <StatCard title="Total Reviews" value={stats.total_reviews} icon={<Activity size={28} />} color="#F59E0B" delay="0.7s" onClick={() => navigate('/admin/reviews')} />
                    
                    {/* Platform Fee Card */}
                    <StatCard 
                        title="Platform Fee" 
                        value={`${platformFee}%`} 
                        icon={<DollarSign size={28} />} 
                        color="#0EA5E9" 
                        delay="0.8s" 
                        actionIcon={<Edit2 size={16} />}
                        onClick={() => { setNewFee(platformFee); setIsFeeModalOpen(true); }} 
                    />
                </div>
            )}

            {/* Platform Fee Modal */}
            {isFeeModalOpen && (
                <div className="admin-modal-overlay" style={{ zIndex: 1000 }}>
                    <div className="fade-in admin-modal-content" style={{ maxWidth: '400px' }}>
                        <button onClick={() => setIsFeeModalOpen(false)} style={{ position: 'absolute', top: '20px', right: '20px', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}><X size={20} /></button>
                        <h3 style={{ marginTop: 0, marginBottom: '10px', fontSize: '20px', color: 'var(--text-main)' }}>Platform Fee</h3>
                        <p style={{ fontSize: '14px', color: 'var(--text-muted)', marginBottom: '20px' }}>Set the percentage of fee taken from each transaction.</p>
                        <form onSubmit={handleUpdateFee}>
                            <div style={{ display: 'flex', alignItems: 'center', background: '#F8FAFC', border: '1px solid var(--border-color)', borderRadius: '10px', padding: '10px 15px', marginBottom: '20px' }}>
                                <input 
                                    type="number" 
                                    value={newFee} 
                                    onChange={(e) => setNewFee(e.target.value)} 
                                    style={{ border: 'none', background: 'transparent', width: '100%', outline: 'none', fontSize: '16px', fontWeight: '600', color: 'var(--text-main)' }} 
                                    step="0.01"
                                    min="0"
                                    max="100"
                                    required 
                                />
                                <span style={{ fontSize: '16px', fontWeight: '700', color: 'var(--text-muted)', marginLeft: '10px' }}>%</span>
                            </div>
                            <div style={{ display: 'flex', gap: '15px' }}>
                                <button type="button" onClick={() => setIsFeeModalOpen(false)} style={{ flex: 1, padding: '12px', background: '#F1F5F9', border: 'none', borderRadius: '10px', cursor: 'pointer', fontWeight: '600' }}>Cancel</button>
                                <button type="submit" disabled={submittingFee} className="btn-primary" style={{ flex: 1, padding: '12px', borderRadius: '10px', fontWeight: '600' }}>{submittingFee ? 'Saving...' : 'Save Changes'}</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Dashboard;
