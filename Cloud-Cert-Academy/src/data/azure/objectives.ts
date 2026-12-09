import type { Domain } from '../../types/content'

// AI-200 official "Skills measured" outline (Microsoft Learn study guide, verified 2026-12-07)
export const AZURE_DOMAINS: Domain[] = [
  {
    id: 'AZ-D1',
    name: 'Develop containerized solutions on Azure',
    weight: 22.5,
    taskStatements: [
      { id: 'AZ-1.1', text: 'Implement container application hosting — build, store, version, and manage container images using Azure Container Registry; build and run images using ACR Tasks; deploy containers to Azure App Service, including environment variables and secrets.' },
      { id: 'AZ-1.2', text: 'Implement container-orchestrated solutions — deploy to Azure Container Apps (environment configuration, revision management); implement event-driven scaling using KEDA in Container Apps; deploy and manage applications to AKS using manifest files; monitor and troubleshoot AKS and Container Apps via logs, events, and end-to-end connectivity.' },
    ],
  },
  {
    id: 'AZ-D2',
    name: 'Develop AI solutions using Azure data management services',
    weight: 27.5,
    taskStatements: [
      { id: 'AZ-2.1', text: 'Develop AI solutions using Azure Cosmos DB for NoSQL — connect via SDK and run queries; optimize query performance and RU consumption with indexing policies and consistency levels; store/retrieve embeddings and execute vector similarity search; implement a change feed processor.' },
      { id: 'AZ-2.2', text: 'Develop AI solutions using Azure Database for PostgreSQL — connect and query using SDKs; model schemas and indexing strategies; optimize query latency and reduce pgvector compute overhead; configure compute, memory, and storage for vector workloads; run vector similarity search and implement RAG patterns with metadata filters; implement connection optimization.' },
      { id: 'AZ-2.3', text: 'Integrate Azure Managed Redis in AI solutions — implement caching, expiration, and invalidation; implement vector indexing for similarity search.' },
    ],
  },
  {
    id: 'AZ-D3',
    name: 'Connect to and consume Azure services',
    weight: 22.5,
    taskStatements: [
      { id: 'AZ-3.1', text: 'Develop event- and message-based AI solutions — queue and process back-end operations using Azure Service Bus (dead-letter queues, messages, topics, subscriptions); implement event-driven workflows using Azure Event Grid (filters, custom events, retries).' },
      { id: 'AZ-3.2', text: 'Develop and implement Azure Functions — build serverless APIs including triggers and bindings; configure and deploy function apps.' },
    ],
  },
  {
    id: 'AZ-D4',
    name: 'Secure, monitor, and troubleshoot Azure solutions',
    weight: 27.5,
    taskStatements: [
      { id: 'AZ-4.1', text: 'Implement secure Azure solutions — secure secrets using Azure Key Vault (rotation and retrieval); store and retrieve app configuration using Azure App Configuration.' },
      { id: 'AZ-4.2', text: 'Monitor and troubleshoot Azure solutions — trace distributed systems using OpenTelemetry SDKs; write KQL queries to analyze logs and metrics.' },
    ],
  },
]
