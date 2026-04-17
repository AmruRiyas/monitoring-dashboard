import React from 'react';
import MetricsTable from './MetricsTable';

function SevereAlertsView({ data, criticalTimestamps, ackedIds, onAcknowledge, lastUpdated }) {
    const now = Date.now();
    const TWENTY_MINUTES = 20 * 60 * 1000;
    const SEVERE_THRESHOLD = 90;

    // Filter for severe alerts
    const severeAlerts = data.filter(item => {
        const maxUtil = Math.max(item.cpu, item.memory);
        const isAcked = ackedIds && ackedIds.has(item.id);
        const firstCriticalTime = criticalTimestamps.get(item.id);
        const sustainedDuration = firstCriticalTime ? (now - firstCriticalTime) : 0;
        const isSustained = sustainedDuration >= TWENTY_MINUTES;
        const isRejected = item.alertCount30Days && item.alertCount30Days >= 100;

        return maxUtil > SEVERE_THRESHOLD && !isAcked && isSustained && !isRejected;
    });

    // Sort by severity (highest utilization first)
    const sortedAlerts = severeAlerts.sort((a, b) => {
        const maxA = Math.max(a.cpu, a.memory);
        const maxB = Math.max(b.cpu, b.memory);
        return maxB - maxA;
    });

    // Calculate duration for each alert
    const alertsWithDuration = sortedAlerts.map(alert => {
        const firstCriticalTime = criticalTimestamps.get(alert.id);
        const durationMs = firstCriticalTime ? (now - firstCriticalTime) : 0;
        const durationMinutes = Math.floor(durationMs / 60000);
        return { ...alert, durationMinutes };
    });

    return (
        <div className="animate-in">
            <div className="glass-panel" style={{
                marginBottom: '2.5rem',
                padding: '2rem 2.5rem',
                background: 'white',
                border: '1px solid hsla(0, 84%, 60%, 0.2)',
                borderRadius: 'var(--radius-lg)',
                boxShadow: '0 10px 30px hsla(0, 84%, 60%, 0.05)'
            }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                        <div style={{
                            fontSize: '2.5rem',
                            background: 'var(--status-critical-bg)',
                            width: '64px',
                            height: '64px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            borderRadius: '16px',
                            boxShadow: '0 8px 16px hsla(0, 84%, 60%, 0.1)'
                        }}>🔥</div>
                        <div>
                            <h2 style={{ margin: 0, color: 'var(--status-critical)', fontSize: '1.75rem', fontWeight: 900, letterSpacing: '-0.04em' }}>
                                Severe Infrastructure Alerts
                            </h2>
                            <p style={{ margin: '0.5rem 0 0 0', color: 'var(--text-muted)', fontSize: '0.95rem', fontWeight: 600 }}>
                                Assets exceeding <span style={{ color: 'var(--status-critical)', fontWeight: 800 }}>90% utilization</span> for over <span style={{ color: 'var(--text-main)', fontWeight: 800 }}>20 minutes</span>
                            </p>
                        </div>
                    </div>
                    {lastUpdated && (
                        <div style={{
                            fontSize: '0.75rem',
                            fontWeight: 800,
                            color: 'var(--text-muted)',
                            background: 'white',
                            padding: '6px 14px',
                            borderRadius: '100px',
                            border: '1px solid var(--glass-stroke)',
                            letterSpacing: '0.08em',
                            textTransform: 'uppercase',
                            boxShadow: '0 2px 4px rgba(0,0,0,0.03)'
                        }}>
                            LIVE SYNC: {lastUpdated.toLocaleString()}
                        </div>
                    )}
                </div>

                <div style={{
                    marginTop: '2rem',
                    fontSize: '3.5rem',
                    fontWeight: 900,
                    color: sortedAlerts.length > 0 ? 'var(--status-critical)' : 'var(--status-ok)',
                    letterSpacing: '-0.05em',
                    display: 'flex',
                    alignItems: 'baseline',
                    gap: '0.75rem'
                }}>
                    {sortedAlerts.length}
                    <span style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-dim)', letterSpacing: '0.04em' }}>
                        {sortedAlerts.length === 1 ? 'SEVERE ALERT ACTIVE' : 'SEVERE ALERTS ACTIVE'}
                    </span>
                </div>
            </div>

            {sortedAlerts.length === 0 ? (
                <div className="glass-panel" style={{
                    padding: '6rem 2rem',
                    textAlign: 'center',
                    background: 'white',
                    border: '1px solid var(--status-ok-bg)'
                }}>
                    <div style={{ fontSize: '4.5rem', marginBottom: '1.5rem', filter: 'drop-shadow(0 0 10px hsla(142, 71%, 45%, 0.2))' }}>🛡️</div>
                    <div style={{ fontSize: '1.5rem', fontWeight: 900, color: 'var(--status-ok)', letterSpacing: '-0.02em' }}>
                        All Systems Normal
                    </div>
                    <div style={{ marginTop: '0.75rem', color: 'var(--text-muted)', fontSize: '1rem', fontWeight: 500 }}>
                        No sustained critical thresholds are currently exceeded.
                    </div>
                </div>
            ) : (
                <MetricsTable
                    data={alertsWithDuration}
                    ackedIds={ackedIds}
                    onAcknowledge={onAcknowledge}
                    showStatus={true}
                />
            )}
        </div>
    );
}

export default SevereAlertsView;
