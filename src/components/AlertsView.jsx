import React, { useState } from 'react';
import MetricsTable from './MetricsTable';

function AlertsView({ alerts, ackedIds, onAcknowledge }) {
    const [category, setCategory] = useState('PROD'); // 'PROD' or 'UAT'
    const [type, setType] = useState('Node'); // 'Node' or 'Service'

    // 1. Filter by Category (Prod vs UAT) AND conditional hide Acknowledged items
    const categoryAlerts = alerts.filter(item => {
        const isAcked = ackedIds && ackedIds.has(item.id);

        // Hide acknowledged items ONLY in UAT tab. Keep them visible in PROD.
        if (category === 'UAT' && isAcked) return false;

        const envName = item.environment.toLowerCase();
        // PROD must include 'prod' but NOT 'pre-prod'
        const isProd = envName.includes('prod') && !envName.includes('pre-prod');
        return category === 'PROD' ? isProd : !isProd;
    });

    // 2. Filter by Type (Node vs Service)
    const displayAlerts = categoryAlerts.filter(item => item.type === type);

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {/* Level 1: Category Tabs */}
            <div style={{ display: 'flex', gap: '1rem', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '1rem' }}>
                {['PROD', 'UAT'].map(cat => (
                    <button
                        key={cat}
                        onClick={() => setCategory(cat)}
                        style={{
                            background: category === cat ? 'var(--primary)' : 'rgba(255,255,255,0.05)',
                            color: category === cat ? 'white' : 'var(--text-muted)',
                            border: 'none',
                            padding: '0.75rem 2rem',
                            borderRadius: 'var(--radius-md)',
                            cursor: 'pointer',
                            fontWeight: 700,
                            fontSize: '1rem',
                            flex: 1,
                            transition: 'all 0.2s'
                        }}
                    >
                        {cat} Environments
                    </button>
                ))}
            </div>

            {/* Level 2: Type Tabs (Pills) */}
            <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center' }}>
                {['Node', 'Service'].map(t => (
                    <button
                        key={t}
                        onClick={() => setType(t)}
                        style={{
                            background: type === t ? 'rgba(255,255,255,0.1)' : 'transparent',
                            color: type === t ? 'white' : 'var(--text-muted)',
                            border: type === t ? '1px solid var(--primary)' : '1px solid var(--border-color)',
                            padding: '0.4rem 1.2rem',
                            borderRadius: '2rem',
                            cursor: 'pointer',
                            fontSize: '0.85rem',
                            fontWeight: 600,
                            transition: 'all 0.2s',
                            minWidth: '100px'
                        }}
                    >
                        {t}s
                    </button>
                ))}
            </div>

            {/* Metrics Grid */}
            {displayAlerts.length > 0 ? (
                <MetricsTable
                    data={displayAlerts}
                    ackedIds={ackedIds}
                    onAcknowledge={onAcknowledge}
                />
            ) : (
                <div className="glass-panel" style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>
                    No {category} {type} alerts found.
                </div>
            )}
        </div>
    );
}

export default AlertsView;
