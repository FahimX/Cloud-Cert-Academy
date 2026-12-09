import type { Comparison } from '../types/content'

const AWS: Comparison[] = [
  { id: 'cmp-aws-ec2-lambda-fargate', cert: 'aws', domainId: 'D3', title: 'EC2 vs Lambda vs Fargate',
    items: [
      { name: 'Amazon EC2', tagline: 'Virtual servers you fully manage', details: ['IaaS — you manage OS, patching, scaling', 'Best for long-running servers, databases, stateful apps', 'Pay per second/hour while running'], bestFor: ['Traditional servers', 'Databases', 'Stateful workloads'], avoidWhen: ['Event-driven short tasks', 'When you want zero server management'] },
      { name: 'AWS Lambda', tagline: 'Serverless functions', details: ['FaaS — upload code, runs on events', 'Auto-scales, pay per execution, scales to zero', 'Max 15 min execution time'], bestFor: ['Event-driven processing', 'API endpoints', 'Sporadic workloads'], avoidWhen: ['Long-running processes', 'Stateful applications', 'Heavy OS dependencies'] },
      { name: 'AWS Fargate', tagline: 'Serverless container compute', details: ['Run containers without managing EC2', 'Works with ECS or EKS', 'Pay per vCPU/GB-second of running tasks'], bestFor: ['Containerized microservices', 'When you want containers without server management'], avoidWhen: ['Simple scripts (use Lambda)', 'When you need full Kubernetes control (use EKS)'] },
    ],
    scenarios: [
      { situation: 'Process image uploads triggered by S3 events, runs 2 seconds per image', answer: 'Lambda', why: 'Event-driven, short-lived, scales to zero — ideal for Lambda' },
      { situation: 'Run a traditional monolithic web server 24/7', answer: 'EC2', why: 'Long-running server with full control — EC2 fits' },
      { situation: 'Deploy containerized microservices without managing nodes', answer: 'Fargate', why: 'Serverless containers — no EC2 management' },
    ],
    traps: ['"Serverless" does not mean "no servers" — AWS still runs servers, you just do not manage them', 'Lambda has a 15-minute max execution — not for long jobs'] },
  { id: 'cmp-aws-s3-ebs-efs', cert: 'aws', domainId: 'D3', title: 'S3 vs EBS vs EFS',
    items: [
      { name: 'Amazon S3', tagline: 'Object storage', details: ['Files accessed via API/HTTP', '11 nines durability, unlimited scale', 'Storage classes for cost optimization'], bestFor: ['Static files', 'Backups', 'Data lakes', 'Media'], avoidWhen: ['Databases needing block storage', 'File systems needing POSIX'] },
      { name: 'Amazon EBS', tagline: 'Block storage', details: ['Volumes attach to EC2 like physical drives', 'SSD or HDD options', 'Single-AZ durability'], bestFor: ['EC2 boot volumes', 'Databases', 'Applications needing block I/O'], avoidWhen: ['Shared file access across instances', 'Object storage'] },
      { name: 'Amazon EFS', tagline: 'Shared file storage', details: ['Managed NFS file system', 'Multiple EC2 instances mount simultaneously', 'Regional or One Zone'], bestFor: ['Shared application files', 'Content management', 'Lift-and-shift file servers'], avoidWhen: ['Object storage', 'Block storage for databases'] },
    ],
    scenarios: [
      { situation: 'Store website images accessible via URL', answer: 'S3', why: 'Object storage with HTTP access' },
      { situation: 'Database volume for EC2 instance', answer: 'EBS', why: 'Block storage attached to EC2' },
      { situation: 'Shared file system for multiple app servers', answer: 'EFS', why: 'NFS file system mountable by many instances' },
    ],
    traps: ['S3 is not a file system — no POSIX semantics', 'EBS is not shared by default — use EFS for shared files'] },
  { id: 'cmp-aws-rds-dynamo-redshift', cert: 'aws', domainId: 'D3', title: 'RDS vs DynamoDB vs Redshift',
    items: [
      { name: 'Amazon RDS', tagline: 'Managed relational database', details: ['MySQL, PostgreSQL, Oracle, SQL Server', 'ACID transactions, SQL queries', 'Multi-AZ for HA'], bestFor: ['Transactional apps', 'Complex queries', 'Existing relational schemas'], avoidWhen: ['Ultra-high scale key-value', 'Analytics workloads'] },
      { name: 'Amazon DynamoDB', tagline: 'Serverless NoSQL database', details: ['Key-value/document model', 'Single-digit ms latency at any scale', 'Automatic scaling'], bestFor: ['Mobile backends', 'Gaming', 'IoT', 'High-scale simple access'], avoidWhen: ['Complex SQL joins', 'Ad-hoc analytics'] },
      { name: 'Amazon Redshift', tagline: 'Data warehouse', details: ['Columnar storage for analytics', 'Petabyte-scale queries', 'BI and reporting'], bestFor: ['Business intelligence', 'Data analytics', 'Large-scale reporting'], avoidWhen: ['OLTP transactions', 'Real-time operational data'] },
    ],
    scenarios: [
      { situation: 'E-commerce order processing with SQL transactions', answer: 'RDS', why: 'Relational ACID transactions needed' },
      { situation: 'Mobile game leaderboards at massive scale', answer: 'DynamoDB', why: 'High-scale low-latency key-value' },
      { situation: 'Annual sales report across billions of records', answer: 'Redshift', why: 'Analytics data warehouse' },
    ],
    traps: ['Redshift is analytics, not OLTP', 'DynamoDB does not support complex joins'] },
  { id: 'cmp-aws-cw-ct-config', cert: 'aws', domainId: 'D2', title: 'CloudWatch vs CloudTrail vs AWS Config',
    items: [
      { name: 'CloudWatch', tagline: 'Monitoring', details: ['Metrics, logs, alarms, dashboards', 'Operational health monitoring', 'Real-time alerting'], bestFor: ['Performance monitoring', 'Log analysis', 'Alerting'], avoidWhen: ['API audit trails', 'Configuration history'] },
      { name: 'CloudTrail', tagline: 'Audit logging', details: ['Records all API calls', 'Who did what, when, from where', 'Compliance auditing'], bestFor: ['Security audits', 'Compliance', 'Incident investigation'], avoidWhen: ['Performance metrics', 'Configuration state tracking'] },
      { name: 'AWS Config', tagline: 'Configuration tracking', details: ['Records resource configuration over time', 'Evaluates compliance rules', 'Configuration history'], bestFor: ['Compliance', 'Change tracking', 'Governance'], avoidWhen: ['Real-time metrics', 'API call logging'] },
    ],
    scenarios: [
      { situation: 'Alert when EC2 CPU exceeds 80%', answer: 'CloudWatch', why: 'Metrics and alarms' },
      { situation: 'Who deleted the S3 bucket?', answer: 'CloudTrail', why: 'API call audit' },
      { situation: 'Was security group rule X in place last week?', answer: 'Config', why: 'Configuration history' },
    ],
    traps: ['CloudTrail is not monitoring — it is audit logging', 'Config is not real-time — it records configuration state'] },
  { id: 'cmp-aws-security-services', cert: 'aws', domainId: 'D2', title: 'GuardDuty vs Inspector vs Shield vs WAF',
    items: [
      { name: 'GuardDuty', tagline: 'Threat detection', details: ['Analyzes CloudTrail, VPC Flow Logs, DNS', 'Detects compromised credentials, crypto mining', 'Findings not prevention'], bestFor: ['Threat detection', 'Security monitoring'], avoidWhen: ['Vulnerability scanning', 'DDoS protection', 'Web filtering'] },
      { name: 'Inspector', tagline: 'Vulnerability scanning', details: ['Scans EC2, ECR, Lambda', 'Software vulnerabilities, network exposure', 'Continuous assessment'], bestFor: ['Vulnerability management', 'Compliance'], avoidWhen: ['Threat detection', 'DDoS protection'] },
      { name: 'Shield', tagline: 'DDoS protection', details: ['Network/transport layer DDoS', 'Standard free, Advanced paid', 'Automatic protection'], bestFor: ['DDoS mitigation'], avoidWhen: ['Application-layer attacks', 'Vulnerability scanning'] },
      { name: 'WAF', tagline: 'Web application firewall', details: ['HTTP/HTTPS filtering', 'SQL injection, XSS, OWASP Top 10', 'Layer 7 protection'], bestFor: ['Web app security', 'API protection'], avoidWhen: ['Network DDoS', 'Vulnerability scanning'] },
    ],
    scenarios: [
      { situation: 'Detect compromised IAM credentials', answer: 'GuardDuty', why: 'Threat detection' },
      { situation: 'Find outdated packages on EC2', answer: 'Inspector', why: 'Vulnerability scanning' },
      { situation: 'Block SQL injection on website', answer: 'WAF', why: 'Application-layer filtering' },
    ],
    traps: ['GuardDuty detects, does not prevent', 'WAF is Layer 7, Shield is Layer 3/4'] },
  { id: 'cmp-aws-regions-az-edge', cert: 'aws', domainId: 'D3', title: 'Regions vs Availability Zones vs Edge Locations',
    items: [
      { name: 'Region', tagline: 'Geographic area', details: ['Physical location worldwide', 'Multiple AZs within', 'Data residency boundary'], bestFor: ['Data sovereignty', 'Low latency regions', 'Compliance'], avoidWhen: ['High availability within region (use AZs)'] },
      { name: 'Availability Zone', tagline: 'Isolated data centers', details: ['One or more data centers in a Region', 'Independent power/networking', 'Use multiple AZs for HA'], bestFor: ['High availability', 'Fault tolerance'], avoidWhen: ['Geographic distribution (use Regions)'] },
      { name: 'Edge Location', tagline: 'Content delivery points', details: ['CloudFront PoPs worldwide', 'Cache content close to users', 'Reduce latency'], bestFor: ['CDN', 'Static content', 'Global performance'], avoidWhen: ['Primary compute', 'Database hosting'] },
    ],
    scenarios: [
      { situation: 'Deploy app in EU for GDPR compliance', answer: 'EU Region', why: 'Data residency' },
      { situation: 'High availability within a region', answer: 'Multiple AZs', why: 'Fault isolation' },
      { situation: 'Serve static content globally fast', answer: 'CloudFront edge locations', why: 'CDN caching' },
    ],
    traps: ['AZs are within Regions, not separate Regions', 'Edge locations are for CDN, not compute'] },
  { id: 'cmp-aws-ec2-pricing', cert: 'aws', domainId: 'D4', title: 'On-Demand vs Spot vs Reserved vs Savings Plans',
    items: [
      { name: 'On-Demand', tagline: 'Pay-as-you-go', details: ['No commitment', 'Full price', 'Best for unpredictable/short-term'], bestFor: ['Variable workloads', 'Testing', 'Unpredictable demand'], avoidWhen: ['Steady predictable usage (use Reserved/Savings Plans)'] },
      { name: 'Spot', tagline: 'Interruptible spare capacity', details: ['Up to 90% discount', 'Can be reclaimed with 2-min notice', 'Best for fault-tolerant'], bestFor: ['Batch jobs', 'CI/CD', 'Data processing'], avoidWhen: ['Databases', 'Mission-critical', 'Stateful apps'] },
      { name: 'Reserved', tagline: '1-3 year commitment', details: ['Up to 72% discount', 'Instance-specific', 'Best for steady workloads'], bestFor: ['Steady 24/7 workloads', 'Predictable usage'], avoidWhen: ['Variable workloads', 'Short-term projects'] },
      { name: 'Savings Plans', tagline: 'Flexible commitment', details: ['Commit to $/hour spend', 'Applies across families/regions/services', 'More flexible than RIs'], bestFor: ['Flexible committed spend', 'Multi-service'], avoidWhen: ['Variable usage', 'Short-term'] },
    ],
    scenarios: [
      { situation: 'Steady web server 24/7 for 1 year', answer: 'Reserved or Savings Plans', why: 'Commitment discount' },
      { situation: 'Nightly batch job, can be interrupted', answer: 'Spot', why: 'Cheapest for interruptible' },
      { situation: 'Unpredictable testing environment', answer: 'On-Demand', why: 'No commitment needed' },
    ],
    traps: ['Spot is cheapest but interruptible — not for databases', 'Reserved is instance-specific; Savings Plans are flexible'] },
  { id: 'cmp-aws-iam-basics', cert: 'aws', domainId: 'D2', title: 'IAM Users vs Groups vs Roles',
    items: [
      { name: 'IAM User', tagline: 'Individual identity', details: ['Long-term credentials', 'For human users', 'Has password + access keys'], bestFor: ['Individual employees', 'Specific people'], avoidWhen: ['Applications (use roles)', 'Teams (use groups)'] },
      { name: 'IAM Group', tagline: 'Collection of users', details: ['Attach policies once', 'All members inherit permissions', 'Simplifies management'], bestFor: ['Teams with same permissions', 'Departments'], avoidWhen: ['Applications', 'Temporary access'] },
      { name: 'IAM Role', tagline: 'Temporary credentials', details: ['Assumed by services/users', 'No long-term keys', 'Cross-account access'], bestFor: ['EC2 applications', 'Cross-account', 'Temporary access'], avoidWhen: ['Long-term human access', 'Simple user management'] },
    ],
    scenarios: [
      { situation: '50 employees need same S3 read access', answer: 'IAM Group', why: 'Shared policy' },
      { situation: 'EC2 app needs S3 access', answer: 'IAM Role', why: 'Temporary credentials' },
      { situation: 'Individual developer needs AWS access', answer: 'IAM User', why: 'Human identity' },
    ],
    traps: ['Roles are not users — they provide temporary credentials', 'Groups cannot be nested in IAM'] },
  { id: 'cmp-aws-scaling', cert: 'aws', domainId: 'D3', title: 'Vertical vs Horizontal Scaling',
    items: [
      { name: 'Vertical Scaling', tagline: 'Bigger server', details: ['Scale up to larger instance', 'Has limits', 'Simpler but single point of failure'], bestFor: ['Simple apps', 'When horizontal is not possible'], avoidWhen: ['High availability needs', 'Massive scale'] },
      { name: 'Horizontal Scaling', tagline: 'More servers', details: ['Add more instances', 'No hard limit', 'Better HA and elasticity'], bestFor: ['Web apps', 'High traffic', 'Fault tolerance'], avoidWhen: ['Stateful apps without shared storage'] },
    ],
    scenarios: [
      { situation: 'Handle 10x traffic spike', answer: 'Horizontal (Auto Scaling)', why: 'Add instances' },
      { situation: 'Single database needs more RAM', answer: 'Vertical', why: 'Bigger instance' },
      { situation: 'High availability requirement', answer: 'Horizontal', why: 'Multiple instances across AZs' },
    ],
    traps: ['Vertical has limits — cannot scale infinitely', 'Horizontal requires stateless design or shared storage'] },
  { id: 'cmp-aws-ha-ft', cert: 'aws', domainId: 'D1', title: 'High Availability vs Fault Tolerance',
    items: [
      { name: 'High Availability', tagline: 'Minimize downtime', details: ['Redundancy + failover', 'Brief downtime acceptable', 'Lower cost than FT'], bestFor: ['Most business apps', 'Cost-sensitive'], avoidWhen: ['Zero-downtime requirements'] },
      { name: 'Fault Tolerance', tagline: 'Continue through failures', details: ['Active redundancy', 'No downtime even if component fails', 'Higher cost/complexity'], bestFor: ['Life-critical', 'Financial systems', 'Zero-downtime'], avoidWhen: ['Cost-sensitive workloads'] },
    ],
    scenarios: [
      { situation: 'E-commerce site — brief maintenance OK', answer: 'High Availability', why: 'Minimize downtime' },
      { situation: 'Air traffic control system', answer: 'Fault Tolerance', why: 'Cannot fail' },
    ],
    traps: ['HA allows brief downtime; FT does not', 'FT is more expensive and complex'] },
]

const AZURE: Comparison[] = [
  { id: 'cmp-az-cosmos-pg-redis', cert: 'azure', domainId: 'AZ-D2', title: 'Cosmos DB vs PostgreSQL+pgvector vs Redis',
    items: [
      { name: 'Cosmos DB', tagline: 'Global NoSQL + vectors', details: ['JSON documents, SQL queries', 'Global distribution, serverless', 'Native vector search'], bestFor: ['Global apps', 'Document storage', 'Serverless scale'], avoidWhen: ['Relational queries', 'Cost-sensitive moderate scale'] },
      { name: 'PostgreSQL+pgvector', tagline: 'Relational + vectors', details: ['SQL + vector similarity', 'Complex queries, transactions', 'Lower cost at moderate scale'], bestFor: ['Relational data', 'Complex queries', 'RAG with filters'], avoidWhen: ['Global distribution', 'Serverless scale'] },
      { name: 'Azure Managed Redis', tagline: 'In-memory cache', details: ['Sub-ms latency', 'Session state, caching', 'Vector search via Redis Stack'], bestFor: ['Caching', 'Session state', 'Real-time lookups'], avoidWhen: ['Persistent storage', 'Complex queries'] },
    ],
    scenarios: [
      { situation: 'Global chat app with embeddings', answer: 'Cosmos DB', why: 'Global distribution + vector search' },
      { situation: 'RAG with relational metadata filters', answer: 'PostgreSQL+pgvector', why: 'SQL + vector + transactions' },
      { situation: 'Cache frequently accessed API responses', answer: 'Redis', why: 'Sub-ms caching' },
    ],
    traps: ['Redis is cache, not primary storage', 'Cosmos DB is NoSQL — no joins'] },
  { id: 'cmp-az-sb-eventgrid', cert: 'azure', domainId: 'AZ-D3', title: 'Service Bus vs Event Grid',
    items: [
      { name: 'Service Bus', tagline: 'Message broker', details: ['Queues/topics, guaranteed delivery', 'Sessions for ordering', 'DLQ for failures', 'At-least-once delivery'], bestFor: ['Reliable messaging', 'Ordered processing', 'Enterprise integration'], avoidWhen: ['Simple event routing', 'Fire-and-forget events'] },
      { name: 'Event Grid', tagline: 'Event router', details: ['Routes events from sources to handlers', 'Pub/sub with filters', 'Best-effort with retries', 'Serverless'], bestFor: ['Event-driven architecture', 'Blob triggers', 'Custom events'], avoidWhen: ['Guaranteed delivery', 'Message ordering', 'Complex workflows'] },
    ],
    scenarios: [
      { situation: 'Process orders reliably in order', answer: 'Service Bus sessions', why: 'Guaranteed ordered delivery' },
      { situation: 'Trigger function on blob upload', answer: 'Event Grid', why: 'Event routing' },
      { situation: 'Send notification to multiple subscribers', answer: 'Service Bus topics', why: 'Pub/sub with subscriptions' },
    ],
    traps: ['Event Grid is best-effort — Service Bus guarantees delivery', 'Service Bus is not for simple events'] },
  { id: 'cmp-az-functions-plans', cert: 'azure', domainId: 'AZ-D3', title: 'Functions Consumption vs Premium vs Dedicated',
    items: [
      { name: 'Consumption', tagline: 'Pay-per-execution', details: ['Scale to zero', 'Cold starts', 'Cheapest for sporadic'], bestFor: ['Sporadic workloads', 'Cost-sensitive', 'Event-driven'], avoidWhen: ['Latency-sensitive', 'Always-on'] },
      { name: 'Premium', tagline: 'Pre-warmed instances', details: ['No cold starts', 'VNet support', 'Higher cost'], bestFor: ['Latency-sensitive', 'VNet requirements', 'Predictable'], avoidWhen: ['Sporadic low-cost'] },
      { name: 'Dedicated', tagline: 'Fixed VMs', details: ['Always-on', 'Full control', 'Highest cost'], bestFor: ['Always-on workloads', 'Full control', 'Legacy'], avoidWhen: ['Cost-sensitive', 'Sporadic'] },
    ],
    scenarios: [
      { situation: 'API needs <100ms response', answer: 'Premium', why: 'No cold starts' },
      { situation: 'Nightly batch job', answer: 'Consumption', why: 'Pay-per-execution' },
      { situation: 'Always-on web service', answer: 'Dedicated', why: 'Fixed capacity' },
    ],
    traps: ['Consumption has cold starts — Premium eliminates them', 'Dedicated is overkill for most functions'] },
  { id: 'cmp-az-kv-appconfig', cert: 'azure', domainId: 'AZ-D4', title: 'Key Vault vs App Configuration',
    items: [
      { name: 'Key Vault', tagline: 'Secrets management', details: ['Passwords, API keys, certificates', 'Encryption keys', 'RBAC, rotation, auditing'], bestFor: ['Secrets', 'Certificates', 'Encryption keys'], avoidWhen: ['Non-secret config', 'Feature flags'] },
      { name: 'App Configuration', tagline: 'App settings', details: ['Key-value config', 'Feature flags', 'Dynamic refresh'], bestFor: ['Feature flags', 'App settings', 'Non-secret config'], avoidWhen: ['Secrets', 'Encryption keys'] },
    ],
    scenarios: [
      { situation: 'Store database password', answer: 'Key Vault', why: 'Secret' },
      { situation: 'Feature flag for gradual rollout', answer: 'App Configuration', why: 'Non-secret config' },
      { situation: 'Store API endpoint URL', answer: 'App Configuration', why: 'Non-secret setting' },
    ],
    traps: ['Never store secrets in App Configuration', 'Key Vault is for secrets only'] },
  { id: 'cmp-az-cosmos-consistency', cert: 'azure', domainId: 'AZ-D2', title: 'Cosmos DB Consistency Levels',
    items: [
      { name: 'Strong', tagline: 'Linearizable', details: ['Strongest guarantee', 'Every read sees latest write', 'Highest RU cost'], bestFor: ['Financial transactions', 'Strong consistency needs'], avoidWhen: ['High throughput', 'Cost-sensitive'] },
      { name: 'Session', tagline: 'Per-session consistency', details: ['Consistent within session', 'Lower cost than Strong', 'Good default'], bestFor: ['User sessions', 'Most apps'], avoidWhen: ['Cross-session consistency'] },
      { name: 'Bounded Staleness', tagline: 'Time/count lag', details: ['Allows controlled staleness', 'Good balance', 'Configurable lag'], bestFor: ['Analytics', 'Eventual consistency needs'], avoidWhen: ['Strong consistency'] },
      { name: 'Eventual', tagline: 'Weakest', details: ['No ordering guarantee', 'Lowest cost', 'Highest throughput'], bestFor: ['Caching', 'Non-critical data'], avoidWhen: ['Consistency needs'] },
    ],
    scenarios: [
      { situation: 'Bank account balance', answer: 'Strong', why: 'Must see latest' },
      { situation: 'User profile in session', answer: 'Session', why: 'Per-session consistency' },
      { situation: 'Analytics dashboard', answer: 'Bounded Staleness or Eventual', why: 'Tolerance for lag' },
    ],
    traps: ['Strong is most expensive — use only when needed', 'Eventual is cheapest but weakest'] },
]

export const COMPARISONS: Comparison[] = [...AWS, ...AZURE]
