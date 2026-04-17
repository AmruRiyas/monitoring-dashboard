export const ENV_CONFIG = [
  { id: 'hmg-prod', name: 'HMG PROD', cluster: 'hmg-prod' },
  { id: 'hmg-preprod', name: 'HMG Pre-Prod', cluster: 'hmg-preprod' },
  { id: 'alibaba-prod', name: 'ASEER PROD', cluster: 'alibaba-prod' },
  { id: 'alibaba-uat', name: 'ASEER UAT', cluster: 'alibaba-uat' },
  { id: 's2-prod', name: 'S2 PROD', cluster: 's2-prod' },
  { id: 's2-uat', name: 'S2 UAT', cluster: 's2-uat' },
  { id: 's3-prod', name: 'S3 PROD', cluster: 's3-prod' },
  { id: 'kfsh-prod', name: 'KFSH PROD', cluster: 'kfsh-prod' },
  { id: 'kfsh-uat', name: 'KFSH UAT', cluster: 'kfsh-uat' },
  { id: 'kauh-prod', name: 'KAUH PROD', cluster: 'kauh-prod' },
];

export const ENV_NAMES = ENV_CONFIG.map(e => e.name);
