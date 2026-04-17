import React, { useState, useMemo } from 'react';

const StatusBadge = ({ status }) => {
    const isError = status !== 'Running';
    return (
        <span style={{
            display: 'inline-flex',
            alignItems: 'center',
            padding: '0.25rem 0.625rem',
            borderRadius: '999px',
            fontSize: '0.75rem',
            fontWeight: 700,
            backgroundColor: isError ? 'var(--status-critical-bg)' : 'rgba(16, 185, 129, 0.1)',
            color: isError ? 'var(--status-critical)' : '#10b981',
            border: `1px solid ${isError ? 'rgba(239, 68, 68, 0.2)' : 'rgba(16, 185, 129, 0.2)'}`,
            gap: '0.375rem'
        }}>
            <span style={{
                width: '6px',
                height: '6px',
                borderRadius: '50%',
                backgroundColor: 'currentColor'
            }}></span>
            {status}
        </span>
    );
};

const UsageBar = ({ label, value, color }) => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', minWidth: '100px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 600 }}>
            <span>{label}</span>
            <span>{value}%</span>
        </div>
        <div style={{ width: '100%', height: '4px', background: 'var(--glass-stroke)', borderRadius: '2px', overflow: 'hidden' }}>
            <div style={{ width: `${value}%`, height: '100%', background: color, borderRadius: '2px' }} />
        </div>
    </div>
);

const NodesView = ({ data, searchQuery = '', selectedEnv = 'All', sortBy = 'Name' }) => {
    // 1. Organize Data: Nodes -> Services -> Pods
    const nodeHierarchy = useMemo(() => {
        const hierarchy = {};

        // First pass: Index Nodes
        data.filter(item => item.type === 'Node').forEach(node => {
            hierarchy[node.id] = { ...node, services: [], pods: [] };
        });

        // Second pass: Attach Services and Pods to Nodes
        data.filter(item => item.type === 'Service').forEach(svc => {
            if (hierarchy[svc.nodeId]) {
                hierarchy[svc.nodeId].services.push(svc);
                if (svc.pods) {
                    hierarchy[svc.nodeId].pods.push(...svc.pods);
                }
            }
        });

        return Object.values(hierarchy);
    }, [data]);

    const [expandedNodes, setExpandedNodes] = useState(new Set());
    const [expandedServices, setExpandedServices] = useState(new Set());

    // Filter and Sort nodes
    const filteredNodes = useMemo(() => {
        let result = nodeHierarchy.filter(node => {
            const matchesEnv = selectedEnv === 'All' || node.environment === selectedEnv;
            const matchesSearch = node.name.toLowerCase().includes(searchQuery.toLowerCase());
            return matchesEnv && matchesSearch;
        });

        return result.sort((a, b) => {
            if (sortBy === 'Name') return a.name.localeCompare(b.name);
            if (sortBy === 'CPU') return b.cpu - a.cpu;
            if (sortBy === 'Memory') return b.memory - a.memory;
            if (sortBy === 'Disk') return (b.diskUsage || 0) - (a.diskUsage || 0);
            return 0;
        });
    }, [nodeHierarchy, selectedEnv, searchQuery, sortBy]);

    const toggleNode = (id) => {
        setExpandedNodes(prev => {
            const next = new Set(prev);
            next.has(id) ? next.delete(id) : next.add(id);
            return next;
        });
    };

    const toggleService = (id, e) => {
        e.stopPropagation(); // Prevent toggling the node when clicking service
        setExpandedServices(prev => {
            const next = new Set(prev);
            next.has(id) ? next.delete(id) : next.add(id);
            return next;
        });
    };

    if (nodeHierarchy.length === 0) {
        return (
            <div className="glass-panel" style={{ padding: '4rem', textAlign: 'center', color: 'var(--text-muted)' }}>
                No node data available.
            </div>
        );
    }

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                    {filteredNodes.length} Active Nodes found
                </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {filteredNodes.length === 0 ? (
                    <div className="glass-panel" style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)' }}>
                        No nodes match your filters.
                    </div>
                ) : (
                    filteredNodes.map(node => (
                        <div key={node.id} className="glass-panel" style={{ padding: 0, overflow: 'hidden' }}>
                            {/* Node Header (Clickable) */}
                            <div
                                onClick={() => toggleNode(node.id)}
                                style={{
                                    padding: '1.25rem 1.5rem',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'space-between',
                                    cursor: 'pointer',
                                    background: expandedNodes.has(node.id) ? 'rgba(255,255,255,0.02)' : 'transparent',
                                    borderBottom: expandedNodes.has(node.id) ? '1px solid var(--glass-stroke)' : 'none',
                                    transition: 'all 0.2s'
                                }}
                            >
                                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                    <div style={{
                                        width: '32px', height: '32px', borderRadius: '8px',
                                        background: 'rgba(59, 130, 246, 0.1)', color: '#3b82f6',
                                        display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem'
                                    }}>
                                        🖥️
                                    </div>
                                    <div>
                                        <div style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--text-main)' }}>{node.name}</div>
                                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontFamily: 'monospace' }}>{node.id}</div>
                                    </div>
                                    <span style={{
                                        fontSize: '0.75rem', padding: '0.2rem 0.5rem', borderRadius: '4px',
                                        background: 'var(--bg-dark)', color: 'var(--text-dim)', fontWeight: 600
                                    }}>
                                        {node.environment}
                                    </span>
                                </div>

                                <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
                                    <UsageBar label="CPU" value={node.cpu} color={node.cpu > 80 ? 'var(--status-critical)' : 'var(--primary)'} />
                                    <UsageBar label="MEM" value={node.memory} color={node.memory > 80 ? 'var(--status-critical)' : 'var(--primary)'} />
                                    <UsageBar label="DISK" value={node.diskUsage || 0} color={node.diskUsage > 80 ? 'var(--status-critical)' : '#a855f7'} />
                                    <div style={{
                                        transform: expandedNodes.has(node.id) ? 'rotate(180deg)' : 'rotate(0deg)',
                                        transition: 'transform 0.2s',
                                        color: 'var(--text-muted)'
                                    }}>▼</div>
                                </div>
                            </div>

                            {/* Node Content (Services List) */}
                            {expandedNodes.has(node.id) && (
                                <div style={{ padding: '1rem 1.5rem', background: 'rgba(0,0,0,0.02)' }}>
                                    <div style={{ marginBottom: '1rem', display: 'flex', gap: '2rem', fontSize: '0.8rem', color: 'var(--text-muted)', paddingBottom: '1rem', borderBottom: '1px solid var(--glass-stroke)' }}>
                                        <span><b>Uptime:</b> {node.uptime || '-'} days</span>
                                        <span><b>Network In:</b> {node.networkIn || '-'} MB/s</span>
                                        <span><b>Network Out:</b> {node.networkOut || '-'} MB/s</span>
                                        <span><b>OS:</b> {node.osImage || '-'}</span>
                                        <span><b>Kubelet:</b> {node.kubeletVersion || '-'}</span>
                                    </div>
                                    <div style={{ marginBottom: '1rem', fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '0.05em', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <span>Scheduled Pods ({node.pods.length})</span>
                                    </div>

                                    {node.pods.length === 0 ? (
                                        <div style={{ color: 'var(--text-muted)', fontStyle: 'italic', fontSize: '0.875rem', marginBottom: '2rem' }}>No pods scheduled on this node.</div>
                                    ) : (
                                        <div className="glass-panel" style={{ padding: '1rem', marginBottom: '2rem', background: 'rgba(255,255,255,0.01)' }}>
                                            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
                                                <thead>
                                                    <tr style={{ color: 'var(--text-dim)', textAlign: 'left', borderBottom: '1px solid var(--glass-stroke)' }}>
                                                        <th style={{ padding: '0.5rem', fontWeight: 600 }}>Pod Name</th>
                                                        <th style={{ padding: '0.5rem', fontWeight: 600 }}>IP</th>
                                                        <th style={{ padding: '0.5rem', fontWeight: 600 }}>Status</th>
                                                        <th style={{ padding: '0.5rem', fontWeight: 600 }}>CPU</th>
                                                        <th style={{ padding: '0.5rem', fontWeight: 600 }}>Memory</th>
                                                        <th style={{ padding: '0.5rem', fontWeight: 600 }}>Start Time</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {node.pods.map(pod => (
                                                        <tr key={pod.id} style={{ borderBottom: '1px solid rgba(0,0,0,0.02)' }}>
                                                            <td style={{ padding: '0.75rem 0.5rem', fontFamily: 'monospace', color: 'var(--text-main)' }}>{pod.name}</td>
                                                            <td style={{ padding: '0.75rem 0.5rem', fontSize: '0.75rem', fontFamily: 'monospace', color: 'var(--text-muted)' }}>{pod.podIP || '-'}</td>
                                                            <td style={{ padding: '0.75rem 0.5rem' }}><StatusBadge status={pod.status} /></td>
                                                            <td style={{ padding: '0.75rem 0.5rem', color: 'var(--text-muted)' }}>{pod.cpu}%</td>
                                                            <td style={{ padding: '0.75rem 0.5rem', color: 'var(--text-muted)' }}>{pod.memory}%</td>
                                                            <td style={{ padding: '0.75rem 0.5rem', color: 'var(--text-muted)', fontSize: '0.75rem' }}>{pod.startTime ? new Date(pod.startTime).toLocaleString() : '-'}</td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        </div>
                                    )}

                                    <div style={{ marginBottom: '1rem', fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                                        Hosted Services ({node.services.length})
                                    </div>

                                    {node.services.length === 0 ? (
                                        <div style={{ color: 'var(--text-muted)', fontStyle: 'italic', fontSize: '0.875rem' }}>No services allocated to this node.</div>
                                    ) : (
                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                            {node.services.map(svc => (
                                                <div key={svc.id} style={{
                                                    background: 'var(--bg-card)',
                                                    borderRadius: '8px',
                                                    border: '1px solid var(--glass-stroke)',
                                                    overflow: 'hidden'
                                                }}>
                                                    {/* Service Header */}
                                                    <div
                                                        onClick={(e) => toggleService(svc.id, e)}
                                                        style={{
                                                            padding: '1rem',
                                                            display: 'flex',
                                                            alignItems: 'center',
                                                            justifyContent: 'space-between',
                                                            cursor: 'pointer'
                                                        }}
                                                    >
                                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                                            <div style={{
                                                                width: '24px', height: '24px', borderRadius: '6px',
                                                                background: 'var(--grad-primary)', color: 'white',
                                                                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem'
                                                            }}>⚙️</div>
                                                            <span style={{ fontWeight: 600, color: 'var(--text-main)' }}>{svc.name}</span>
                                                            <span style={{
                                                                fontSize: '0.7rem', padding: '0.1rem 0.4rem', borderRadius: '4px',
                                                                background: 'rgba(59, 130, 246, 0.1)', color: '#3b82f6', fontWeight: 700
                                                            }}>
                                                                {svc.kind}
                                                            </span>
                                                            <span style={{
                                                                fontSize: '0.7rem', padding: '0.1rem 0.4rem', borderRadius: '4px',
                                                                background: 'rgba(0,0,0,0.05)', color: 'var(--text-muted)'
                                                            }}>
                                                                {svc.pods ? svc.pods.length : 0} pods
                                                            </span>
                                                        </div>

                                                        <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
                                                            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                                                                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                                                                    <span>{svc.requestsPerSecond || 0} RPS</span>
                                                                    <span style={{ color: svc.errorRate > 1 ? 'var(--status-critical)' : 'inherit' }}>{svc.errorRate || 0}% Err</span>
                                                                </div>
                                                                <div style={{ width: '1px', height: '24px', background: 'var(--glass-stroke)' }}></div>
                                                                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                                                                    <span>{svc.avgLatency || 0}ms avg</span>
                                                                    <span>{svc.p95Latency || 0}ms p95</span>
                                                                </div>
                                                                <div style={{ width: '1px', height: '24px', background: 'var(--glass-stroke)' }}></div>
                                                                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>CPU: <b style={{ color: svc.cpu > 80 ? 'var(--status-critical)' : 'inherit' }}>{svc.cpu}%</b></span>
                                                                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>MEM: <b style={{ color: svc.memory > 80 ? 'var(--status-critical)' : 'inherit' }}>{svc.memory}%</b></span>
                                                            </div>
                                                            <div style={{
                                                                transform: expandedServices.has(svc.id) ? 'rotate(180deg)' : 'rotate(0deg)',
                                                                transition: 'transform 0.2s',
                                                                color: 'var(--text-muted)',
                                                                fontSize: '0.8rem'
                                                            }}>▼</div>
                                                        </div>
                                                    </div>

                                                    {/* Pods List */}
                                                    {expandedServices.has(svc.id) && svc.pods && (
                                                        <div style={{
                                                            padding: '1rem',
                                                            borderTop: '1px solid var(--glass-stroke)',
                                                            background: 'rgba(250, 250, 250, 0.5)'
                                                        }}>
                                                            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
                                                                <thead>
                                                                    <tr style={{ color: 'var(--text-dim)', textAlign: 'left', borderBottom: '1px solid var(--glass-stroke)' }}>
                                                                        <th style={{ padding: '0.5rem', fontWeight: 600 }}>Pod Name</th>
                                                                        <th style={{ padding: '0.5rem', fontWeight: 600 }}>IP</th>
                                                                        <th style={{ padding: '0.5rem', fontWeight: 600 }}>Status</th>
                                                                        <th style={{ padding: '0.5rem', fontWeight: 600 }}>CPU</th>
                                                                        <th style={{ padding: '0.5rem', fontWeight: 600 }}>Memory</th>
                                                                        <th style={{ padding: '0.5rem', fontWeight: 600 }}>Restarts</th>
                                                                        <th style={{ padding: '0.5rem', fontWeight: 600 }}>Start Time</th>
                                                                    </tr>
                                                                </thead>
                                                                <tbody>
                                                                    {svc.pods.map(pod => (
                                                                        <tr key={pod.id} style={{ borderBottom: '1px solid rgba(0,0,0,0.02)' }}>
                                                                            <td style={{ padding: '0.75rem 0.5rem', fontFamily: 'monospace', color: 'var(--text-main)' }}>
                                                                                <div>{pod.name}</div>
                                                                                <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{pod.image}</div>
                                                                            </td>
                                                                            <td style={{ padding: '0.75rem 0.5rem', fontSize: '0.75rem', fontFamily: 'monospace', color: 'var(--text-muted)' }}>{pod.podIP || '-'}</td>
                                                                            <td style={{ padding: '0.75rem 0.5rem' }}><StatusBadge status={pod.status} /></td>
                                                                            <td style={{ padding: '0.75rem 0.5rem', color: 'var(--text-muted)' }}>{pod.cpu}%</td>
                                                                            <td style={{ padding: '0.75rem 0.5rem', color: 'var(--text-muted)' }}>{pod.memory}%</td>
                                                                            <td style={{ padding: '0.75rem 0.5rem', color: pod.restarts > 0 ? 'var(--status-critical)' : 'var(--text-muted)' }}>{pod.restarts}</td>
                                                                            <td style={{ padding: '0.75rem 0.5rem', color: 'var(--text-muted)', fontSize: '0.75rem' }}>{pod.startTime ? new Date(pod.startTime).toLocaleString() : '-'}</td>
                                                                        </tr>
                                                                    ))}
                                                                </tbody>
                                                            </table>
                                                        </div>
                                                    )}
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    )))}
            </div>
        </div>
    );
};

export default NodesView;
