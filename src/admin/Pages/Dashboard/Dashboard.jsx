import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { config } from '../../../config';
import { ToastContainer, toast } from 'react-toastify';
import { Users, UserPlus, Calendar, Activity } from 'lucide-react';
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

        fetchDashboardData();
    }, []);

    const StatCard = ({ title, value, icon, color, delay, onClick }) => (
        <div className="stat-card fade-in" style={{ animationDelay: delay, borderLeft: `4px solid ${color}`, cursor: onClick ? 'pointer' : 'default' }} onClick={onClick}>
            <div>
                <div className="stat-card-title">{title}</div>
                <div className="stat-card-value">{value}</div>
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
                    <StatCard title="System Status" value="Active" icon={<Activity size={28} />} color="var(--accent-danger)" delay="0.8s" />
                </div>
            )}
        </div>
    );
};

export default Dashboard;
