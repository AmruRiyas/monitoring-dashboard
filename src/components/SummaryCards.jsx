import React from 'react';

function SummaryCards({ alerts, totalResources }) {
    const alertCount = alerts.length;
    const health = totalResources > 0 ? Math.round(((totalResources - alertCount) / totalResources) * 100) : 100;

    return (
        <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '1.5rem'
        }}>
            {/* Inventory Card */}
            <div className="glass-panel animate-in" style={{ padding: '1.75rem 2rem', background: 'white', minHeight: '140px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div>
                        <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '0.8rem', color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 800 }}>
                            Total Resources
                        </h3>
                        <div style={{ fontSize: '2.5rem', fontWeight: 900, color: 'var(--text-main)', letterSpacing: '-0.04em' }}>
                            {totalResources}
                        </div>
                        <div style={{ fontSize: '0.8rem', marginTop: '0.4rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                            Distributed across multi-cloud
                        </div>
                    </div>
                    <div style={{ fontSize: '1.75rem', opacity: 0.1, background: '#f8fafc', padding: '12px', borderRadius: '12px' }}>📦</div>
                </div>
            </div>

            {/* Alert Status Card */}
            <div className="glass-panel animate-in" style={{
                padding: '1.75rem 2rem',
                background: 'white',
                animationDelay: '0.1s',
                minHeight: '140px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                borderBottom: `4px solid ${alertCount > 0 ? 'var(--status-critical)' : 'var(--status-ok)'}`
            }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div>
                        <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '0.8rem', color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 800 }}>
                            Alert Status
                        </h3>
                        <div style={{ fontSize: '2.5rem', fontWeight: 900, color: alertCount > 0 ? 'var(--status-critical)' : 'var(--status-ok)', letterSpacing: '-0.04em' }}>
                            {alertCount}
                        </div>
                        <div style={{ fontSize: '0.8rem', marginTop: '0.4rem', color: alertCount > 0 ? 'var(--status-critical)' : 'var(--status-ok)', fontWeight: 700 }}>
                            {alertCount > 0 ? 'Action required immediately' : 'All systems operational'}
                        </div>
                    </div>
                    <div style={{ fontSize: '1.75rem', opacity: 0.2 }}>{alertCount > 0 ? '🚨' : '🛡️'}</div>
                </div>
            </div>

            {/* Health Score Card */}
            <div className="glass-panel animate-in" style={{
                padding: '1.75rem 2rem',
                background: 'white',
                animationDelay: '0.2s',
                minHeight: '140px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                position: 'relative',
                overflow: 'hidden'
            }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div>
                        <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '0.8rem', color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 800 }}>
                            Platform Health
                        </h3>
                        <div style={{ fontSize: '2.5rem', fontWeight: 900, color: 'var(--text-main)', letterSpacing: '-0.04em', display: 'flex', alignItems: 'baseline', gap: '2px' }}>
                            {health}<span style={{ fontSize: '1rem', opacity: 0.4 }}>%</span>
                        </div>
                        <div style={{ fontSize: '0.8rem', marginTop: '0.4rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                            Rolling 24-hour availability
                        </div>
                    </div>
                    <div style={{ fontSize: '1.75rem', opacity: 0.1 }}>⚡</div>
                </div>
                <div style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    height: '4px',
                    width: `${health}%`,
                    background: 'var(--grad-primary)',
                    borderRadius: '0 4px 4px 0',
                    transition: 'width 1s ease-out'
                }}></div>
            </div>
        </div>
    );
}

export default SummaryCards;
