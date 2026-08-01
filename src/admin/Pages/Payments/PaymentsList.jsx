import React, { useEffect, useState } from 'react';
import { config } from '../../../config';
import { ToastContainer, toast } from 'react-toastify';
import { Search, CheckCircle, XCircle, RefreshCcw } from 'lucide-react';
import Loading from '../../../Loading/Loading';

const PaymentsList = () => {
    const [requests, setRequests] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('');
    
    useEffect(() => {
        fetchRequests();
    }, [statusFilter]);

    const fetchRequests = async () => {
        setLoading(true);
        try {
            const token = localStorage.getItem('adminToken');
            let url = `${config.backEndBaseUrl}admin/withdrawal-requests`;
            if (statusFilter) {
                url += `?status_filter=${statusFilter}`;
            }
            const response = await fetch(url, {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            if (response.ok) {
                const data = await response.json();
                setRequests(data);
            }
        } catch (error) {
            toast.error("Network error fetching requests");
        } finally {
            setLoading(false);
        }
    };

    const handleUpdateStatus = async (id, status) => {
        try {
            const token = localStorage.getItem('adminToken');
            const response = await fetch(`${config.backEndBaseUrl}admin/withdrawal-requests/${id}`, {
                method: 'PUT',
                headers: { 
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ status })
            });
            
            if (response.ok) {
                toast.success(`Request marked as ${status}`);
                fetchRequests(); // refresh list
            } else {
                toast.error(`Failed to update request`);
            }
        } catch (error) {
            toast.error("Network error updating request");
        }
    };

    const filteredRequests = requests.filter(req => 
        req.doctor_name?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="fade-in">
            <ToastContainer />
            <div className="admin-header-row">
                <div>
                    <h2 style={{ margin: 0, fontSize: '24px', fontWeight: '700' }}>Withdrawal Requests</h2>
                    <p style={{ color: 'var(--text-muted)', marginTop: '5px' }}>Manage doctor payment and withdrawal requests.</p>
                </div>
                <div className="admin-header-actions">
                    <select 
                        value={statusFilter} 
                        onChange={(e) => setStatusFilter(e.target.value)} 
                        style={{ padding: '8px 12px', borderRadius: '12px', border: '1px solid var(--border-color)', background: '#fff', outline: 'none' }}
                    >
                        <option value="">All Statuses</option>
                        <option value="pending">Pending</option>
                        <option value="approved">Approved</option>
                        <option value="rejected">Rejected</option>
                    </select>

                    <div style={{ display: 'flex', alignItems: 'center', background: '#fff', border: '1px solid var(--border-color)', borderRadius: '12px', padding: '8px 12px', flex: '1 1 200px' }}>
                        <Search size={18} color="var(--text-muted)" />
                        <input 
                            type="text" 
                            placeholder="Search by doctor..." 
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            style={{ border: 'none', outline: 'none', marginLeft: '10px', fontSize: '14px', width: '100%', background: 'transparent' }} 
                        />
                    </div>
                    <button onClick={fetchRequests} className="btn-primary" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', padding: '10px 20px', background: '#F1F5F9', color: 'var(--text-main)' }}>
                        <RefreshCcw size={18} /> Refresh
                    </button>
                </div>
            </div>

            <div className="table-responsive-container">
                {loading ? <Loading message="Loading requests..." /> : (
                    <table className="directory-table">
                        <thead>
                            <tr>
                                <th>Doctor</th>
                                <th>Amount</th>
                                <th>Status</th>
                                <th>Request Date</th>
                                <th>Processed Date</th>
                                <th style={{ textAlign: 'right' }}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredRequests.length > 0 ? filteredRequests.map(req => (
                                <tr key={req.id}>
                                    <td>
                                        <div style={{ fontWeight: '600' }}>{req.doctor_name || 'Unknown'}</div>
                                        <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>ID: {req.doctor_id}</div>
                                    </td>
                                    <td>
                                        <span style={{ fontWeight: '600', color: 'var(--text-main)' }}>${req.amount}</span>
                                    </td>
                                    <td>
                                        <span className={`status-badge status-${req.status || 'pending'}`}>
                                            {req.status}
                                        </span>
                                    </td>
                                    <td style={{ color: 'var(--text-muted)', fontSize: '13px' }}>
                                        {req.request_date ? new Date(req.request_date).toLocaleString() : 'N/A'}
                                    </td>
                                    <td style={{ color: 'var(--text-muted)', fontSize: '13px' }}>
                                        {req.processed_date ? new Date(req.processed_date).toLocaleString() : '-'}
                                    </td>
                                    <td style={{ textAlign: 'right' }}>
                                        {req.status === 'pending' && (
                                            <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
                                                <button onClick={() => handleUpdateStatus(req.id, 'approved')} className="action-btn" style={{ color: 'var(--accent-success)', background: '#ECFDF5' }} title="Approve">
                                                    <CheckCircle size={18} />
                                                </button>
                                                <button onClick={() => handleUpdateStatus(req.id, 'rejected')} className="action-btn" style={{ color: 'var(--accent-danger)', background: '#FEF2F2' }} title="Reject">
                                                    <XCircle size={18} />
                                                </button>
                                            </div>
                                        )}
                                    </td>
                                </tr>
                            )) : (
                                <tr>
                                    <td colSpan="6" style={{ textAlign: 'center', padding: '40px 20px', color: 'var(--text-muted)' }}>
                                        No withdrawal requests found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    );
};

export default PaymentsList;
