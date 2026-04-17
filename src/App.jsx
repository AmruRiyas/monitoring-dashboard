import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import FilterBar from './components/FilterBar';
import SummaryCards from './components/SummaryCards';
import MetricsTable from './components/MetricsTable';
import AlertsView from './components/AlertsView';
import SevereAlertsView from './components/SevereAlertsView';
import RejectedServicesView from './components/RejectedServicesView';
import NodesView from './components/NodesView';
import LoginPage from './components/LoginPage';
import AlertPopup from './components/AlertPopup';

import DashboardControl from './components/DashboardControl';
import SearchBar from './components/SearchBar';
import SortDropdown from './components/SortDropdown';
import { fetchInfraData } from './services/infraService';

function App() {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedEnv, setSelectedEnv] = useState('All');
    const [lastUpdated, setLastUpdated] = useState(new Date());
    const [view, setView] = useState('dashboard'); // 'dashboard', 'alerts', 'severe', 'nodes', 'rejected'
    const [ackedIds, setAckedIds] = useState(new Set());

    // Authentication State
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [currentUser, setCurrentUser] = useState(null);

    // Dashboard Filter State
    const [dashboardType, setDashboardType] = useState('All'); // 'All', 'Service', 'Node'
    const [searchQuery, setSearchQuery] = useState('');

    // Nodes View State
    const [nodeSearchQuery, setNodeSearchQuery] = useState('');
    const [nodeSelectedEnv, setNodeSelectedEnv] = useState('All');
    const [nodeSortBy, setNodeSortBy] = useState('Name');

    // Popup State
    const [newCriticalAlerts, setNewCriticalAlerts] = useState([]);
    const [showPopup, setShowPopup] = useState(false);

    // Track previous alert IDs to detect *new* ones
    const prevAlertIdsRef = React.useRef(new Set());

    // Track when resources first became critical (for 30-min threshold)
    const [criticalTimestamps, setCriticalTimestamps] = useState(new Map());

    const handleAcknowledge = (id) => {
        setAckedIds(prev => {
            const next = new Set(prev);
            if (next.has(id)) next.delete(id);
            else next.add(id);
            return next;
        });
    };

    const handleLogin = (username) => {
        setIsAuthenticated(true);
        setCurrentUser(username);
        setView('dashboard');
    };

    const handleLogout = () => {
        setIsAuthenticated(false);
        setCurrentUser(null);
        setView('dashboard');
    };

    const loadData = async () => {
        // Don't show loading spinner on updates after first load
        if (data.length === 0) setLoading(true);

        try {
            const result = await fetchInfraData();

            // 1. Identify Critical Alerts in the new batch
            const currentCritical = result.filter(item => item.cpu > 85 || item.memory > 85);
            const currentCriticalIds = new Set(currentCritical.map(item => item.id));

            // 2. Update Critical Timestamps
            const now = Date.now();
            const THIRTY_MINUTES = 30 * 60 * 1000; // 30 minutes in milliseconds

            setCriticalTimestamps(prev => {
                const next = new Map(prev);

                // Add timestamps for newly critical items
                currentCritical.forEach(item => {
                    if (!next.has(item.id)) {
                        next.set(item.id, now);
                    }
                });

                // Remove timestamps for items no longer critical
                prev.forEach((timestamp, id) => {
                    if (!currentCriticalIds.has(id)) {
                        next.delete(id);
                    }
                });

                return next;
            });

            // 3. Compare with previous batch to find *SUSTAINED* alerts (≥30 min)
            // Only run this check if it's not the very first load
            if (data.length > 0) {
                const freshAlerts = currentCritical.filter(item => {
                    const envName = item.environment.toLowerCase();
                    const isProd = envName.includes('prod') && !envName.includes('pre-prod');

                    // Check if this is a new alert AND has been critical for ≥30 minutes
                    const firstCriticalTime = criticalTimestamps.get(item.id);
                    const sustainedDuration = firstCriticalTime ? (now - firstCriticalTime) : 0;
                    const isSustained = sustainedDuration >= THIRTY_MINUTES;

                    return isProd &&
                        !prevAlertIdsRef.current.has(item.id) &&
                        (!ackedIds || !ackedIds.has(item.id)) &&
                        isSustained;
                });

                if (freshAlerts.length > 0) {
                    setNewCriticalAlerts(freshAlerts);
                    setShowPopup(true);
                }
            }

            // 4. Auto-Reset Acknowledgements: 
            // If an ID is in ackedIds but is NO LONGER critical, remove it from ackedIds.
            // This ensures that if the service spikes again later, it will need to be re-checked.
            setAckedIds(prev => {
                let changed = false;
                const next = new Set(prev);
                prev.forEach(id => {
                    if (!currentCriticalIds.has(id)) {
                        next.delete(id);
                        changed = true;
                    }
                });
                return changed ? next : prev;
            });

            // 5. Update Reference for next time
            prevAlertIdsRef.current = currentCriticalIds;

            // Sort: PROD first, then others
            const sorted = result.sort((a, b) => {
                const aEnv = a.environment.toLowerCase();
                const bEnv = b.environment.toLowerCase();

                const aIsProd = aEnv.includes('prod') && !aEnv.includes('pre-prod');
                const bIsProd = bEnv.includes('prod') && !bEnv.includes('pre-prod');

                if (aIsProd && !bIsProd) return -1;
                if (!aIsProd && bIsProd) return 1;
                return 0;
            });
            setData(sorted);
            setLastUpdated(new Date());
        } catch (err) {
            console.error("Failed to fetch infra data", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadData();
        const interval = setInterval(loadData, 600000); // Poll every 600 seconds (10 minutes)
        return () => clearInterval(interval);
    }, []);

    // Extract unique environments for Nodes View
    const nodeEnvironments = React.useMemo(() => {
        const envs = new Set(data.map(item => item.environment));
        return ['All', ...Array.from(envs).sort()];
    }, [data]);

    const alerts = data.filter(item =>
        (item.cpu > 85 || item.memory > 85) &&
        (!item.alertCount30Days || item.alertCount30Days < 100)
    );

    // Dashboard Logic:
    // Show ALL data by default (unless filtered by Env/Type/Search)
    const getFilteredData = () => {
        // Base data: Filter by Environment if specific one selected
        let baseData = data;

        if (selectedEnv === 'PROD') {
            baseData = data.filter(item => {
                const env = item.environment.toLowerCase();
                return env.includes('prod') && !env.includes('pre-prod');
            });
        } else if (selectedEnv === 'UAT') {
            baseData = data.filter(item => {
                const env = item.environment.toLowerCase();
                return !(env.includes('prod') && !env.includes('pre-prod'));
            });
        } else if (selectedEnv !== 'All') {
            baseData = data.filter(item => item.environment === selectedEnv);
        }

        // Filter by Type (Service/Node)
        if (dashboardType !== 'All') {
            baseData = baseData.filter(item => item.type === dashboardType);
        }

        // Filter by Search Query
        if (searchQuery) {
            const query = searchQuery.toLowerCase();
            baseData = baseData.filter(item =>
                item.name.toLowerCase().includes(query) ||
                item.environment.toLowerCase().includes(query)
            );
        }

        return baseData;
    };

    const filteredData = getFilteredData();


    // Show login page if not authenticated
    if (!isAuthenticated) {
        return <LoginPage onLogin={handleLogin} />;
    }

    const headerControls = (
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            {view === 'dashboard' ? (
                <>
                    <SearchBar value={searchQuery} onChange={setSearchQuery} />
                    <div style={{ width: '1px', height: '24px', background: 'var(--glass-stroke)', margin: '0 4px' }}></div>
                    <DashboardControl activeType={dashboardType} onTypeChange={setDashboardType} />
                    <div style={{ width: '1px', height: '24px', background: 'var(--glass-stroke)', margin: '0 4px' }}></div>
                    <FilterBar selected={selectedEnv} onSelect={setSelectedEnv} />
                </>
            ) : view === 'nodes' ? (
                <>
                    <SearchBar value={nodeSearchQuery} onChange={setNodeSearchQuery} />
                    <div style={{ width: '1px', height: '24px', background: 'var(--glass-stroke)', margin: '0 4px' }}></div>
                    <FilterBar selected={nodeSelectedEnv} onSelect={setNodeSelectedEnv} customOptions={nodeEnvironments} />
                    <div style={{ width: '1px', height: '24px', background: 'var(--glass-stroke)', margin: '0 4px' }}></div>
                    <SortDropdown selected={nodeSortBy} onSelect={setNodeSortBy} />
                </>
            ) : null}
        </div>
    );

    return (
        <Layout
            currentView={view}
            onViewChange={setView}
            currentUser={currentUser}
            onLogout={handleLogout}
            headerControls={headerControls}
        >
            {showPopup && (
                <AlertPopup
                    newAlerts={newCriticalAlerts}
                    onClose={() => setShowPopup(false)}
                />
            )}

            <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem', height: '100%' }}>
                {view !== 'resources' && <SummaryCards alerts={alerts} totalResources={data.length} />}

                <div className="animate-in">
                    <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'baseline',
                        marginBottom: '1rem',
                        padding: '0 0.5rem'
                    }}>
                        <div style={{ color: 'var(--text-dim)', fontSize: '0.875rem', fontWeight: 600 }}>
                            Live monitoring active • {data.length} total assets tracked
                        </div>
                        <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem', fontWeight: 700 }}>
                            LAST DATA SYNC: {lastUpdated.toLocaleTimeString()}
                        </div>
                    </div>

                    {loading ? (
                        <div className="glass-panel" style={{ padding: '6rem 2rem', textAlign: 'center', background: 'white' }}>
                            <div style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-main)' }}>Synchronizing infrastructure data...</div>
                        </div>
                    ) : (
                        <>
                            {view === 'severe' ? (
                                <SevereAlertsView
                                    data={data}
                                    criticalTimestamps={criticalTimestamps}
                                    lastUpdated={lastUpdated}
                                    ackedIds={ackedIds}
                                    onAcknowledge={handleAcknowledge}
                                />
                            ) : view === 'rejected' ? (
                                <RejectedServicesView data={data} />
                            ) : view === 'nodes' ? (
                                <NodesView
                                    data={data}
                                    searchQuery={nodeSearchQuery}
                                    selectedEnv={nodeSelectedEnv}
                                    sortBy={nodeSortBy}
                                />
                            ) : view === 'alerts' ? (
                                <AlertsView
                                    alerts={alerts}
                                    ackedIds={ackedIds}
                                    onAcknowledge={handleAcknowledge}
                                />
                            ) : (
                                <>
                                    {filteredData.length === 0 ? (
                                        <div className="glass-panel" style={{ padding: '6rem 2rem', textAlign: 'center', background: 'white', color: 'var(--text-muted)' }}>
                                            No assets match the current filter criteria.
                                        </div>
                                    ) : (
                                        <MetricsTable
                                            data={filteredData}
                                            ackedIds={ackedIds}
                                            onAcknowledge={handleAcknowledge}
                                            showStatus={false}
                                        />
                                    )}
                                </>
                            )}
                        </>
                    )}
                </div>
            </div>
        </Layout>
    );
}

export default App;
