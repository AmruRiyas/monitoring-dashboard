import React from 'react';

function UsageBar({ value, label }) {
    const isCritical = value > 85;
    const isWarning = value > 70 && value <= 85;

    let color = 'var(--primary)';
    if (isCritical) color = 'var(--status-critical)';
    else if (isWarning) color = 'var(--status-warning)';

    return (
        <div style={{ flex: 1, minWidth: '80px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', marginBottom: '0.4rem', color: 'var(--text-dim)' }}>
                <span>{label}</span>
                <span style={{ fontWeight: 800, color: isCritical ? color : 'var(--text-main)', letterSpacing: '0.02em' }}>{value}%</span>
            </div>
            <div style={{
                width: '100%',
                height: '8px',
                background: 'hsla(222, 47%, 12%, 0.05)',
                borderRadius: '100px',
                overflow: 'hidden',
                boxShadow: 'inset 0 1px 2px rgba(0,0,0,0.05)'
            }}>
                <div style={{
                    width: `${value}%`,
                    height: '100%',
                    background: isCritical
                        ? 'linear-gradient(90deg, hsl(0, 84%, 55%), hsl(0, 84%, 65%))'
                        : isWarning
                            ? 'linear-gradient(90deg, hsl(38, 92%, 45%), hsl(38, 92%, 55%))'
                            : 'linear-gradient(90deg, hsl(221, 83%, 53%), hsl(221, 83%, 65%))',
                    borderRadius: '100px',
                    transition: 'width 0.8s cubic-bezier(0.16, 1, 0.3, 1)',
                }}></div>
            </div>
        </div>
    );
}

function MetricsTable({ data, ackedIds, onAcknowledge, showStatus = true }) {
    const [sortConfig, setSortConfig] = React.useState({ key: null, direction: 'desc' });
    const [expandedNodes, setExpandedNodes] = React.useState(new Set());

    const toggleNodeExpansion = (nodeId) => {
        setExpandedNodes(prev => {
            const next = new Set(prev);
            if (next.has(nodeId)) next.delete(nodeId);
            else next.add(nodeId);
            return next;
        });
    };

    const getStatusBadge = (cpu, memory) => {
        const maxUtil = Math.max(cpu, memory);
        if (maxUtil > 85) return { label: 'Critical', color: 'var(--status-critical)', icon: '🚨' };
        if (maxUtil > 70) return { label: 'Warning', color: 'var(--status-warning)', icon: '⚠️' };
        return { label: 'Healthy', color: 'var(--status-ok)', icon: '🛡️' };
    };

    const handleSort = (key) => {
        let direction = 'desc';
        if (sortConfig.key === key && sortConfig.direction === 'desc') direction = 'asc';
        setSortConfig({ key, direction });
    };

    const getSortIndicator = (key) => {
        if (sortConfig.key !== key) return <span style={{ opacity: 0.3, marginLeft: '5px' }}>↕</span>;
        return <span style={{ marginLeft: '5px', color: 'var(--primary)' }}>{sortConfig.direction === 'asc' ? '↑' : '↓'}</span>;
    };

    // Stable Grid Template with Min-Widths
    const gridTemplate = showStatus
        ? '40px minmax(200px, 1.8fr) 100px 120px minmax(140px, 1.5fr) minmax(140px, 1.5fr) 120px 120px'
        : '40px minmax(200px, 1.8fr) 100px 120px minmax(140px, 1.5fr) minmax(140px, 1.5fr) 120px';

    const groupedData = React.useMemo(() => {
        const groups = {};
        data.forEach(item => {
            if (!groups[item.environment]) groups[item.environment] = [];
            groups[item.environment].push(item);
        });
        return groups;
    }, [data]);

    const sortedEnvNames = React.useMemo(() => {
        return Object.keys(groupedData).sort((a, b) => {
            const aName = a.toLowerCase();
            const bName = b.toLowerCase();
            const aIsProd = aName.includes('prod') && !aName.includes('pre-prod');
            const bIsProd = bName.includes('prod') && !bName.includes('pre-prod');
            if (aIsProd && !bIsProd) return -1;
            if (!aIsProd && bIsProd) return 1;
            return a.localeCompare(b);
        });
    }, [groupedData]);

    return (
        <div style={{
            width: '100%',
            overflowX: 'auto',
            borderRadius: 'var(--radius-lg)',
            border: '1px solid var(--glass-stroke)',
            background: 'white',
            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.02)'
        }}>
            <div style={{ minWidth: '1000px' }}>
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: gridTemplate,
                    padding: '1.25rem 1.75rem',
                    borderBottom: '1px solid var(--glass-stroke)',
                    background: 'hsl(210, 40%, 96%)',
                    fontWeight: 800,
                    fontSize: '0.75rem',
                    color: 'var(--text-muted)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                    position: 'sticky',
                    top: 0,
                    zIndex: 5
                }}>
                    <div></div>
                    <div>Resource Name</div>
                    <div>Type</div>
                    <div>Environment</div>
                    <div onClick={() => handleSort('cpu')} style={{ cursor: 'pointer', display: 'flex', alignItems: 'center' }}>
                        CPU Load {getSortIndicator('cpu')}
                    </div>
                    <div onClick={() => handleSort('memory')} style={{ cursor: 'pointer', display: 'flex', alignItems: 'center' }}>
                        Memory {getSortIndicator('memory')}
                    </div>
                    <div style={{ textAlign: 'center' }}>Condition</div>
                    {showStatus && <div style={{ textAlign: 'center' }}>Action</div>}
                </div>

                <div style={{ maxHeight: 'calc(100vh - 400px)', overflowY: 'auto' }}>
                    {data.length === 0 && (
                        <div style={{ padding: '5rem 2rem', textAlign: 'center', color: 'var(--text-muted)', fontSize: '1rem', fontWeight: 500 }}>
                            No active infrastructure monitored.
                        </div>
                    )}

                    {sortedEnvNames.map((envName, eIdx) => {
                        const items = groupedData[envName].sort((a, b) => {
                            if (sortConfig.key) {
                                if (a[sortConfig.key] < b[sortConfig.key]) return sortConfig.direction === 'asc' ? -1 : 1;
                                if (a[sortConfig.key] > b[sortConfig.key]) return sortConfig.direction === 'asc' ? 1 : -1;
                            }
                            return 0;
                        });

                        const isProd = envName.toLowerCase().includes('prod') && !envName.toLowerCase().includes('pre-prod');

                        return (
                            <div key={envName} className="animate-in" style={{ animationDelay: `${eIdx * 0.05}s` }}>
                                <div style={{
                                    padding: '0.85rem 1.75rem',
                                    background: isProd ? 'hsla(221, 83%, 53%, 0.05)' : 'hsl(210, 40%, 98%)',
                                    borderTop: '1px solid var(--glass-stroke)',
                                    borderBottom: '1px solid var(--glass-stroke)',
                                    fontWeight: 800,
                                    color: isProd ? 'var(--primary)' : 'var(--text-muted)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '0.75rem',
                                    fontSize: '0.875rem'
                                }}>
                                    <span style={{ opacity: 0.6 }}>{isProd ? '🛡️' : '🔧'}</span>
                                    {envName}
                                    <span style={{
                                        fontSize: '0.7rem',
                                        fontWeight: 700,
                                        opacity: 0.8,
                                        background: 'white',
                                        padding: '2px 10px',
                                        borderRadius: '100px',
                                        marginLeft: 'auto',
                                        border: '1px solid var(--glass-stroke)',
                                        color: 'var(--text-muted)'
                                    }}>
                                        {items.length} ACTIVE
                                    </span>
                                </div>

                                {items.map(item => {
                                    const isCritical = item.cpu > 85 || item.memory > 85;
                                    const isAcked = ackedIds && ackedIds.has(item.id);
                                    const isNode = item.type === 'Node';
                                    const isExpanded = expandedNodes.has(item.id);
                                    const status = getStatusBadge(item.cpu, item.memory);

                                    const nodeServices = isNode && isExpanded
                                        ? data.filter(d => d.nodeId === item.id).sort((a, b) => {
                                            const maxA = Math.max(a.cpu, a.memory);
                                            const maxB = Math.max(b.cpu, b.memory);
                                            return maxB - maxA;
                                        })
                                        : [];

                                    return (
                                        <React.Fragment key={item.id}>
                                            <div style={{
                                                display: 'grid',
                                                gridTemplateColumns: gridTemplate,
                                                padding: '0.85rem 1.75rem',
                                                borderBottom: '1px solid var(--glass-stroke)',
                                                alignItems: 'center',
                                                background: isCritical && !isAcked ? 'var(--status-critical-bg)' : 'transparent',
                                                transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
                                                opacity: isAcked ? 0.6 : 1
                                            }}>
                                                <div>
                                                    {isNode && (
                                                        <button
                                                            onClick={() => toggleNodeExpansion(item.id)}
                                                            style={{
                                                                background: isExpanded ? 'var(--primary)' : 'white',
                                                                border: '1px solid var(--glass-stroke)',
                                                                cursor: 'pointer',
                                                                borderRadius: '8px',
                                                                width: '28px',
                                                                height: '28px',
                                                                display: 'flex',
                                                                alignItems: 'center',
                                                                justifyContent: 'center',
                                                                color: isExpanded ? 'white' : 'var(--text-muted)',
                                                                fontSize: '1rem',
                                                                fontWeight: 800,
                                                                transition: 'all 0.3s',
                                                                boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
                                                            }}
                                                        >
                                                            {isExpanded ? '−' : '+'}
                                                        </button>
                                                    )}
                                                </div>

                                                <div style={{
                                                    fontWeight: 700,
                                                    color: 'var(--text-main)',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    gap: '0.75rem',
                                                    overflow: 'hidden'
                                                }}>
                                                    {isCritical && !isAcked && <span style={{ minWidth: '10px', height: '10px', borderRadius: '50%', background: 'var(--status-critical)', boxShadow: '0 0 8px hsla(0, 84%, 55%, 0.4)' }}></span>}
                                                    <span style={{
                                                        whiteSpace: 'nowrap',
                                                        overflow: 'hidden',
                                                        textOverflow: 'ellipsis',
                                                        maxWidth: '100%'
                                                    }} title={item.name}>
                                                        {item.name}
                                                    </span>
                                                    {!isNode && item.kind && (
                                                        <span style={{
                                                            fontSize: '0.6rem',
                                                            padding: '2px 6px',
                                                            borderRadius: '4px',
                                                            background: 'rgba(59, 130, 246, 0.1)',
                                                            color: '#3b82f6',
                                                            fontWeight: 800,
                                                            marginLeft: '8px',
                                                            whiteSpace: 'nowrap'
                                                        }}>
                                                            {item.kind}
                                                        </span>
                                                    )}
                                                </div>

                                                <div>
                                                    <span style={{
                                                        background: 'white',
                                                        padding: '4px 10px',
                                                        borderRadius: '6px',
                                                        fontSize: '0.7rem',
                                                        fontWeight: 700,
                                                        color: 'var(--text-muted)',
                                                        border: '1px solid var(--glass-stroke)'
                                                    }}>{item.type}</span>
                                                </div>

                                                <div style={{ color: 'var(--text-dim)', fontSize: '0.8rem', fontWeight: 500, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{item.environment}</div>

                                                <div style={{ paddingRight: '1rem' }}>
                                                    <UsageBar value={item.cpu} label="" />
                                                </div>

                                                <div style={{ paddingRight: '1rem' }}>
                                                    <UsageBar value={item.memory} label="" />
                                                </div>

                                                <div style={{ textAlign: 'center' }}>
                                                    <span style={{
                                                        fontSize: '0.7rem',
                                                        padding: '6px 14px',
                                                        borderRadius: '100px',
                                                        background: status.color === 'var(--status-ok)' ? 'var(--status-ok-bg)' : status.color + '10',
                                                        color: status.color,
                                                        border: `1px solid ${status.color}20`,
                                                        fontWeight: 800,
                                                        display: 'inline-flex',
                                                        alignItems: 'center',
                                                        gap: '0.4rem',
                                                        textTransform: 'uppercase',
                                                        letterSpacing: '0.05em'
                                                    }}>
                                                        {status.icon} {status.label}
                                                    </span>
                                                </div>

                                                {showStatus && (
                                                    <div style={{ textAlign: 'center' }}>
                                                        <button
                                                            onClick={() => onAcknowledge && onAcknowledge(item.id)}
                                                            style={{
                                                                background: isAcked ? 'var(--status-ok)' : 'white',
                                                                border: '1px solid',
                                                                borderColor: isAcked ? 'var(--status-ok)' : 'var(--glass-stroke)',
                                                                color: isAcked ? 'white' : 'var(--text-main)',
                                                                padding: '6px 12px',
                                                                borderRadius: '8px',
                                                                cursor: 'pointer',
                                                                fontSize: '0.7rem',
                                                                fontWeight: 800,
                                                                transition: 'all 0.2s',
                                                                width: '100%',
                                                                maxWidth: '80px',
                                                                textTransform: 'uppercase',
                                                                letterSpacing: '0.08em',
                                                                boxShadow: '0 2px 4px rgba(0,0,0,0.03)'
                                                            }}
                                                        >
                                                            {isAcked ? 'DONE' : 'ACK'}
                                                        </button>
                                                    </div>
                                                )}
                                            </div>

                                            {isNode && isExpanded && nodeServices.map(service => (
                                                <div key={service.id} style={{
                                                    display: 'grid',
                                                    gridTemplateColumns: gridTemplate,
                                                    padding: '0.75rem 1.75rem 0.75rem 4rem',
                                                    borderBottom: '1px solid var(--glass-stroke)',
                                                    alignItems: 'center',
                                                    background: 'hsla(210, 40%, 98%, 0.6)',
                                                    opacity: isAcked || ackedIds?.has(service.id) ? 0.6 : 1
                                                }}>
                                                    <div></div>
                                                    <div style={{
                                                        fontWeight: 600,
                                                        color: 'var(--text-muted)',
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        gap: '0.75rem',
                                                        overflow: 'hidden'
                                                    }}>
                                                        <span style={{ opacity: 0.4, fontSize: '1rem' }}>∟</span>
                                                        <span style={{ textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap' }} title={service.name}>
                                                            {service.name}
                                                        </span>
                                                        {service.kind && (
                                                            <span style={{
                                                                fontSize: '0.6rem',
                                                                padding: '2px 6px',
                                                                borderRadius: '4px',
                                                                background: 'rgba(59, 130, 246, 0.1)',
                                                                color: '#3b82f6',
                                                                fontWeight: 800,
                                                                marginLeft: '4px'
                                                            }}>
                                                                {service.kind}
                                                            </span>
                                                        )}
                                                    </div>
                                                    <div><span style={{ fontSize: '0.65rem', opacity: 0.6, fontWeight: 700 }}>SVC</span></div>
                                                    <div></div>
                                                    <div style={{ paddingRight: '1rem' }}><UsageBar value={service.cpu} label="" /></div>
                                                    <div style={{ paddingRight: '1rem' }}><UsageBar value={service.memory} label="" /></div>
                                                    <div style={{ textAlign: 'center' }}>
                                                        <span style={{ fontSize: '0.7rem', color: getStatusBadge(service.cpu, service.memory).color, fontWeight: 800 }}>
                                                            {getStatusBadge(service.cpu, service.memory).label}
                                                        </span>
                                                    </div>
                                                    {showStatus && <div style={{ textAlign: 'center' }}>
                                                        <button
                                                            onClick={() => onAcknowledge && onAcknowledge(service.id)}
                                                            style={{
                                                                background: 'transparent',
                                                                border: 'none',
                                                                color: ackedIds?.has(service.id) ? 'var(--status-ok)' : 'var(--text-dim)',
                                                                fontSize: '0.75rem',
                                                                fontWeight: 800,
                                                                cursor: 'pointer'
                                                            }}
                                                        >
                                                            {ackedIds?.has(service.id) ? '✓' : 'ACK'}
                                                        </button>
                                                    </div>}
                                                </div>
                                            ))}
                                        </React.Fragment>
                                    );
                                })}
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}

export default MetricsTable;
