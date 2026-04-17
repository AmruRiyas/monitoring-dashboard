import React from 'react';

function Layout({ children, currentView, onViewChange, currentUser, onLogout, headerControls }) {
    return (
        <div style={{
            display: 'flex',
            height: '100vh',
            background: 'var(--bg-dark)',
            overflow: 'hidden'
        }}>
            {/* SaaS Sidebar - Stable & Professional */}
            <aside style={{
                width: '260px',
                minWidth: '260px',
                height: '100%',
                background: 'var(--bg-sidebar)',
                borderRight: '1px solid var(--glass-stroke)',
                display: 'flex',
                flexDirection: 'column',
                padding: '2rem 1.25rem',
                zIndex: 20
            }}>


                <div style={{
                    marginBottom: '2rem',
                    padding: '0 0.5rem'
                }}>
                    <div style={{
                        fontSize: '1.25rem',
                        fontWeight: 900,
                        backgroundImage: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        letterSpacing: '-0.03em',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem'
                    }}>
                        <span style={{ fontSize: '1.5rem' }}>⚡</span> Infra Watch
                    </div>
                </div>

                <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', height: '100%' }}>



                    <div
                        onClick={() => onViewChange('dashboard')}
                        style={{
                            padding: '0.75rem 1rem',
                            background: currentView === 'dashboard' ? 'rgba(59, 130, 246, 0.1)' : 'transparent',
                            borderRadius: '8px',
                            fontWeight: 700,
                            cursor: 'pointer',
                            color: currentView === 'dashboard' ? 'var(--primary)' : 'var(--text-muted)',
                            transition: 'all 0.2s',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.75rem'
                        }}
                    >
                        📊 Dashboard
                    </div>
                    <div
                        onClick={() => onViewChange('nodes')}
                        style={{
                            padding: '0.75rem 1rem',
                            background: currentView === 'nodes' ? 'rgba(59, 130, 246, 0.1)' : 'transparent',
                            borderRadius: '8px',
                            fontWeight: 700,
                            cursor: 'pointer',
                            color: currentView === 'nodes' ? 'var(--primary)' : 'var(--text-muted)',
                            transition: 'all 0.2s',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.75rem'
                        }}
                    >
                        🖥️ Nodes
                    </div>

                    <div style={{ fontSize: '0.7rem', color: 'var(--text-dim)', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em', marginTop: '1.5rem', marginBottom: '0.25rem', padding: '0 1rem' }}>Monitoring</div>
                    <div
                        onClick={() => onViewChange('alerts')}
                        style={{
                            padding: '0.75rem 1rem',
                            background: currentView === 'alerts' ? 'var(--status-critical-bg)' : 'transparent',
                            borderRadius: '8px',
                            fontWeight: 700,
                            cursor: 'pointer',
                            color: currentView === 'alerts' ? 'var(--status-critical)' : 'var(--text-muted)',
                            transition: 'all 0.2s',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.75rem'
                        }}
                    >
                        ⚠️ Active Alerts
                    </div>
                    <div
                        onClick={() => onViewChange('severe')}
                        style={{
                            padding: '0.75rem 1rem',
                            background: currentView === 'severe' ? 'var(--status-critical-bg)' : 'transparent',
                            borderRadius: '8px',
                            fontWeight: 700,
                            cursor: 'pointer',
                            color: currentView === 'severe' ? 'var(--status-critical)' : 'var(--text-muted)',
                            transition: 'all 0.2s',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.75rem'
                        }}
                    >
                        🔥 Severe Alerts
                    </div>

                    <div
                        onClick={() => onViewChange('rejected')}
                        style={{
                            padding: '0.75rem 1rem',
                            background: currentView === 'rejected' ? 'var(--status-critical-bg)' : 'transparent',
                            borderRadius: '8px',
                            fontWeight: 700,
                            cursor: 'pointer',
                            color: currentView === 'rejected' ? 'var(--status-critical)' : 'var(--text-muted)',
                            transition: 'all 0.2s',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.75rem'
                        }}
                    >
                        🚫 Rejected Services
                    </div>

                    <div style={{
                        marginTop: 'auto',
                        paddingTop: '1.5rem',
                        borderTop: '1px solid var(--glass-stroke)'
                    }}>
                        <div style={{
                            padding: '0.5rem',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '1rem'
                        }}>
                            <div>
                                <div style={{ fontSize: '0.75rem', color: 'var(--text-dim)', fontWeight: 700, textTransform: 'uppercase', marginBottom: '0.5rem', letterSpacing: '0.05em' }}>User Account</div>
                                <div style={{ fontWeight: 800, color: 'var(--text-main)', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    👤 {currentUser}
                                </div>
                            </div>
                            <button
                                onClick={onLogout}
                                style={{
                                    width: '100%',
                                    padding: '0.75rem',
                                    background: 'var(--status-critical-bg)',
                                    border: 'none',
                                    borderRadius: '10px',
                                    color: 'var(--status-critical)',
                                    cursor: 'pointer',
                                    fontSize: '0.875rem',
                                    fontWeight: 800,
                                    transition: 'all 0.2s',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    gap: '0.5rem'
                                }}
                            >
                                🚪 Sign Out
                            </button>
                        </div>
                    </div>
                </nav>
            </aside>

            {/* Main Content Area */}
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
                {/* Fixed SaaS Top Header */}
                <header style={{
                    height: '72px',
                    minHeight: '72px',
                    background: 'white',
                    borderBottom: '1px solid var(--glass-stroke)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '0 2.5rem',
                    zIndex: 15,
                    boxShadow: '0 2px 8px rgba(0,0,0,0.02)'
                }}>
                    <div style={{ fontWeight: 800, fontSize: '1.25rem', color: 'var(--text-main)', letterSpacing: '-0.02em' }}>
                        {currentView === 'dashboard' ? 'Infrastructure Dashboard' : currentView === 'nodes' ? 'Cluster Node Overview' : currentView === 'alerts' ? 'Active Alerts' : currentView === 'severe' ? 'Severe Alerts View' : 'Rejected Services View'}
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                        {headerControls}
                    </div>
                </header>

                {/* Dashboard Content */}
                <main style={{
                    flex: 1,
                    overflowY: 'auto',
                    padding: '2rem 2.5rem',
                    background: 'var(--bg-dark)'
                }}>
                    <div style={{ maxWidth: '1600px', margin: '0 auto' }}>
                        {children}
                    </div>
                </main>
            </div>
        </div>
    );
}

export default Layout;
