import React from 'react';

function AlertPopup({ newAlerts, onClose }) {
    if (!newAlerts || newAlerts.length === 0) return null;

    const services = newAlerts.filter(a => a.type === 'Service');
    const nodes = newAlerts.filter(a => a.type === 'Node');

    const renderAlertList = (alerts, title) => {
        if (alerts.length === 0) return null;
        return (
            <div style={{ marginBottom: title === 'Services' && nodes.length > 0 ? '1.5rem' : '0' }}>
                <h3 style={{
                    fontSize: '0.9rem',
                    color: 'var(--text-muted)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    marginBottom: '0.75rem',
                    borderBottom: '1px solid rgba(255,255,255,0.05)',
                    paddingBottom: '0.25rem'
                }}>
                    {title} ({alerts.length})
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    {alerts.map(alert => (
                        <div key={alert.id} style={{
                            background: 'rgba(239, 68, 68, 0.1)',
                            border: '1px solid rgba(239, 68, 68, 0.2)',
                            borderRadius: 'var(--radius-md)',
                            padding: '1rem',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '0.25rem'
                        }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <div style={{ fontWeight: 600, fontSize: '1.1rem' }}>{alert.name}</div>
                                <div style={{ fontSize: '0.75rem', background: 'rgba(255,255,255,0.05)', padding: '0.2rem 0.5rem', borderRadius: '4px', border: '1px solid var(--border-color)' }}>{alert.type}</div>
                            </div>
                            <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{alert.environment}</div>
                            <div style={{ display: 'flex', gap: '1rem', marginTop: '0.5rem' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>CPU:</span>
                                    <span style={{ color: alert.cpu > 85 ? 'var(--status-critical)' : 'inherit', fontWeight: 600 }}>{alert.cpu}%</span>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>MEM:</span>
                                    <span style={{ color: alert.memory > 85 ? 'var(--status-critical)' : 'inherit', fontWeight: 600 }}>{alert.memory}%</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        );
    };

    return (
        <div style={{
            position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
            background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(4px)', zIndex: 1000,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            animation: 'fadeIn 0.2s'
        }}>
            <div className="glass-panel" style={{
                width: '100%', maxWidth: '500px', padding: '2rem',
                border: '1px solid rgba(239, 68, 68, 0.3)',
                boxShadow: '0 0 30px rgba(239, 68, 68, 0.1)',
                position: 'relative'
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '1rem' }}>
                    <div style={{
                        width: '40px', height: '40px', borderRadius: '50%',
                        background: 'rgba(239, 68, 68, 0.1)', color: 'var(--status-critical)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: '1.2rem', fontWeight: 'bold'
                    }}>⚠️</div>
                    <div>
                        <h2 style={{ margin: 0, fontSize: '1.5rem' }}>New Critical Alerts</h2>
                        <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>The following resources have just exceeded critical thresholds.</div>
                    </div>
                </div>

                <div style={{ maxHeight: '400px', overflowY: 'auto', marginBottom: '2rem', paddingRight: '0.5rem' }}>
                    {renderAlertList(services, 'Services')}
                    {renderAlertList(nodes, 'Nodes')}
                </div>

                <div style={{ textAlign: 'right' }}>
                    <button
                        onClick={onClose}
                        style={{
                            background: 'var(--primary)',
                            color: 'white',
                            border: 'none',
                            padding: '0.75rem 2rem',
                            borderRadius: 'var(--radius-md)',
                            cursor: 'pointer',
                            fontWeight: 700,
                            transition: 'all 0.2s'
                        }}
                    >
                        Acknowledge
                    </button>
                </div>
            </div>
        </div>
    );
}

export default AlertPopup;
