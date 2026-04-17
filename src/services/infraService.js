import { ENV_CONFIG } from '../config/infraConfig';

const SERVICE_NAMES = [
    'lab-scheduled', 'lab-vidaptor-integration', 'noty-builder-ui', 'old-csi-net-empi-hijridte',
    'phr-pharmacygui', 'redis-superset', 'ren-hemodialysis-srv', 'report-studio-ui', 'superset',
    'superset-worker-beat', 'worker', 'node-exporter', 'robusta-prometheus-node-exporter',
    'ack-prometheus-gpu-exporter', 'ehr-ic-ui', 'hhc-service', 'hhc-ui', 'ie-dashboards',
    'lab-labgui', 'lab-labmgt-srv', 'csi-rms-morgue-java-service', 'csi-rms-reservation-java-sev',
    'csi-rms-resource-registry-java-sev', 'csi-rms-ui', 'csi-roles-permissions-management-service',
    'csi-setup-ui', 'csi-support-portal', 'csi-ui-registry-service', 'csi-uif-admin-ui',
    'csi-uif-settings', 'csi-workflow-automation-service-java-sev', 'dbtools', 'document-generator-core',
    'e-consent-v2', 'csi-net-noty-email', 'csi-noty-ui', 'csi-otp-service', 'csi-personalization-service-java-sev',
    'csi-pharmacy-ui', 'csi-phr-base', 'csi-phr-base-v2', 'csi-phr-cron', 'csi-pms-adt-request-java-sev',
    'csi-pms-adt-ui', 'csi-report-studio-ui', 'csi-rf-file-uploader', 'csi-rf-jdbc-sink',
    'csi-rf-reportingservice', 'csi-rms-masterdata-java-sev', 'csi-java-ehr-ip-doctor-prescription',
    'csi-lab-labg-ui', 'csi-master-data-management-service', 'csi-mlm-ui', 'csi-morgue-ui',
    'csi-net-base-email', 'csi-net-base-integrations-medispan', 'csi-net-base-message-templates',
    'csi-net-base-notifications', 'csi-net-base-notifications-query', 'csi-net-base-sms',
    'csi-net-base-wss', 'csi-net-bb-mgt-srv', 'csi-net-bloodbnk', 'csi-net-ehr-opd-patient',
    'csi-ehr-common-java-sev', 'csi-ie-general', 'csi-ehr-ic-dashboard-java-sev', 'csi-ehr-opd-java-sev'
];
const NODES_PER_ENV = 10;

// Helper to generate random usage (but more stable for reference purposes)
const visualRandom = () => Math.floor(Math.random() * 100);

const NAMESPACES = ['vida-prod', 'kube-system', 'lens-metrics', 'metallb-system', 'kube-state-metrics', 'monitoring'];
const KINDS = ['Deployment', 'DaemonSet', 'StatefulSet', 'Job'];

export const fetchInfraData = async () => {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500));

    const data = [];

    ENV_CONFIG.forEach(env => {
        const nodes = [];

        // Generate Nodes first
        for (let i = 1; i <= NODES_PER_ENV; i++) {
            const node = {
                id: `${env.id}-node-${i}`,
                name: `worker-${env.cluster.replace('-prod', '').replace('-uat', '')}-${i}`,
                type: 'Node',
                environment: env.name,
                cpu: visualRandom(),
                memory: visualRandom(),
                diskUsage: Math.floor(Math.random() * 80) + 10,
                networkIn: (Math.random() * 100).toFixed(1), // MB/s
                networkOut: (Math.random() * 100).toFixed(1), // MB/s
                uptime: Math.floor(Math.random() * 30) + 1, // days
                osImage: 'Ubuntu 22.04.3 LTS',
                kubeletVersion: 'v1.28.2'
            };
            nodes.push(node);
            data.push(node);
        }

        // Generate Services and assign to nodes
        SERVICE_NAMES.forEach((svc, idx) => {
            // Distribute services across nodes (round-robin)
            const assignedNode = nodes[idx % nodes.length];
            const namespace = NAMESPACES[idx % NAMESPACES.length];
            const kind = idx % 5 === 0 ? 'DaemonSet' : (idx % 7 === 0 ? 'StatefulSet' : 'Deployment');

            // Simulate high alert counts for specific services
            let alertCount = Math.floor(Math.random() * 50);
            if (svc === 'csi-ehr-common-java-sev' || svc === 'csi-ie-general') {
                alertCount = 100 + Math.floor(Math.random() * 50);
            } else if (Math.random() > 0.8) {
                alertCount = Math.floor(Math.random() * 150);
            }

            // Generate Mock Pods for this service
            const totalPods = Math.floor(Math.random() * 3) + 1;
            const runningPods = Math.random() > 0.1 ? totalPods : Math.floor(Math.random() * totalPods);
            const pods = [];
            for (let p = 1; p <= totalPods; p++) {
                pods.push({
                    id: `${env.id}-svc-${idx}-pod-${p}`,
                    name: `${svc.toLowerCase().replace(/\s+/g, '-')}-${Math.random().toString(36).substring(7)}`,
                    status: p <= runningPods ? 'Running' : 'Pending',
                    cpu: visualRandom(),
                    memory: visualRandom(),
                    restarts: Math.random() > 0.9 ? Math.floor(Math.random() * 5) : 0,
                    podIP: `10.244.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`,
                    startTime: new Date(Date.now() - Math.floor(Math.random() * 86400000 * 5)).toISOString(),
                    image: `${svc.toLowerCase().replace(/\s+/g, '')}:v${Math.floor(Math.random() * 5)}.0.${Math.floor(Math.random() * 10)}`
                });
            }

            data.push({
                id: `${env.id}-svc-${idx}`,
                name: svc.toLowerCase().replace(/\s+/g, '-'),
                type: 'Service',
                kind: kind,
                namespace: namespace,
                environment: env.name,
                cpu: visualRandom(),
                memory: visualRandom(),
                cpuMills: (Math.random() * 20).toFixed(2), // m
                memoryBytes: (Math.random() * 1000).toFixed(2), // Mi/Gi
                memoryUnit: Math.random() > 0.8 ? 'Gi' : 'Mi',
                nodeId: assignedNode.id,  // Link service to node
                nodeName: assignedNode.name,
                alertCount30Days: alertCount,
                requestsPerSecond: Math.floor(Math.random() * 500) + 10,
                errorRate: (Math.random() * 2).toFixed(2), // %
                avgLatency: Math.floor(Math.random() * 200) + 20, // ms
                p95Latency: Math.floor(Math.random() * 500) + 50, // ms
                pods: pods // Attach pods
            });
        });
    });

    return data;
};
