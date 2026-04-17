import React from 'react';

const RejectedServicesView = ({ data }) => {
    // Filter for Services with > 100 alerts in 30 days
    const rejectedServices = data.filter(item =>
        item.type === 'Service' && item.alertCount30Days && item.alertCount30Days >= 100
    );

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div className="glass-panel" style={{ padding: '1.5rem', borderLeft: '4px solid var(--status-critical)' }}>
                <h2 style={{ margin: '0 0 0.5rem 0', fontSize: '1.25rem', color: 'var(--text-main)' }}>Rejected Services (High Instability)</h2>
                <div style={{ color: 'var(--text-muted)' }}>
                    These services have triggered <strong>100+ alerts</strong> in the last 30 days. Immediate architectural review is recommended.
                </div>
            </div>

            {rejectedServices.length === 0 ? (
                <div className="glass-panel" style={{ padding: '4rem', textAlign: 'center', color: 'var(--text-muted)' }}>
                    No services have exceeded the rejection threshold (100 alerts/30 days).
                </div>
            ) : (
                <div className="glass-panel">
                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <thead>
                            <tr style={{ borderBottom: '1px solid var(--glass-stroke)' }}>
                                <th style={{ textAlign: 'left', padding: '1rem', color: 'var(--text-dim)', fontSize: '0.75rem', textTransform: 'uppercase' }}>Service Name</th>
                                <th style={{ textAlign: 'left', padding: '1rem', color: 'var(--text-dim)', fontSize: '0.75rem', textTransform: 'uppercase' }}>Environment</th>
                                <th style={{ textAlign: 'left', padding: '1rem', color: 'var(--text-dim)', fontSize: '0.75rem', textTransform: 'uppercase' }}>Node</th>
                                <th style={{ textAlign: 'right', padding: '1rem', color: 'var(--text-dim)', fontSize: '0.75rem', textTransform: 'uppercase' }}>30-Day Alert Count</th>
                                <th style={{ textAlign: 'center', padding: '1rem', color: 'var(--text-dim)', fontSize: '0.75rem', textTransform: 'uppercase' }}>Current Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {rejectedServices.map(service => {
                                const isCritical = service.cpu > 85 || service.memory > 85;
                                return (
                                    <tr key={service.id} style={{ borderBottom: '1px solid var(--glass-stroke)' }}>
                                        <td style={{ padding: '1rem', fontWeight: 600 }}>{service.name}</td>
                                        <td style={{ padding: '1rem', color: 'var(--text-muted)' }}>
                                            <span style={{
                                                padding: '0.25rem 0.5rem',
                                                background: 'var(--bg-sidebar)',
                                                borderRadius: '4px',
                                                fontSize: '0.8rem',
                                                border: '1px solid var(--glass-stroke)'
                                            }}>
                                                {service.environment}
                                            </span>
                                        </td>
                                        <td style={{ padding: '1rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>{service.nodeName}</td>
                                        <td style={{ padding: '1rem', textAlign: 'right', fontWeight: 700, color: 'var(--status-critical)' }}>
                                            {service.alertCount30Days}
                                        </td>
                                        <td style={{ padding: '1rem', textAlign: 'center' }}>
                                            <span style={{
                                                display: 'inline-flex',
                                                alignItems: 'center',
                                                gap: '0.4rem',
                                                padding: '0.25rem 0.6rem',
                                                borderRadius: '100px',
                                                fontSize: '0.75rem',
                                                fontWeight: 700,
                                                background: isCritical ? 'var(--status-critical-bg)' : 'var(--status-ok-bg)',
                                                color: isCritical ? 'var(--status-critical)' : 'var(--status-ok)'
                                            }}>
                                                <span style={{
                                                    width: '6px',
                                                    height: '6px',
                                                    borderRadius: '50%',
                                                    background: 'currentColor'
                                                }}></span>
                                                {isCritical ? 'CRITICAL' : 'HEALTHY'}
                                            </span>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default RejectedServicesView;
