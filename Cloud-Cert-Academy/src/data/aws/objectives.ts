import type { Domain } from '../../types/content'

// AWS CLF-C02 official content outline (Exam Guide CLF-C02 v1.3, verified 2026-12-07)
export const AWS_DOMAINS: Domain[] = [
  {
    id: 'D1',
    name: 'Cloud Concepts',
    weight: 24,
    taskStatements: [
      { id: '1.1', text: 'Define the benefits of the AWS Cloud.' },
      { id: '1.2', text: 'Identify design principles of the AWS Cloud.' },
      { id: '1.3', text: 'Understand the benefits of and strategies for migration to the AWS Cloud.' },
      { id: '1.4', text: 'Understand concepts of cloud economics.' },
    ],
  },
  {
    id: 'D2',
    name: 'Security and Compliance',
    weight: 30,
    taskStatements: [
      { id: '2.1', text: 'Understand the AWS shared responsibility model.' },
      { id: '2.2', text: 'Understand AWS Cloud security, governance, and compliance concepts.' },
      { id: '2.3', text: 'Identify AWS access management capabilities.' },
      { id: '2.4', text: 'Identify components and resources for security.' },
    ],
  },
  {
    id: 'D3',
    name: 'Cloud Technology and Services',
    weight: 34,
    taskStatements: [
      { id: '3.1', text: 'Define methods of deploying and operating in the AWS Cloud.' },
      { id: '3.2', text: 'Define the AWS global infrastructure.' },
      { id: '3.3', text: 'Identify AWS compute services.' },
      { id: '3.4', text: 'Identify AWS database services.' },
      { id: '3.5', text: 'Identify AWS network services.' },
      { id: '3.6', text: 'Identify AWS storage services.' },
      { id: '3.7', text: 'Identify AWS AI/ML services and analytics services.' },
      { id: '3.8', text: 'Identify services from other in-scope AWS service categories.' },
    ],
  },
  {
    id: 'D4',
    name: 'Billing, Pricing, and Support',
    weight: 12,
    taskStatements: [
      { id: '4.1', text: 'Compare AWS pricing models.' },
      { id: '4.2', text: 'Understand resources for billing, budget, and cost management.' },
      { id: '4.3', text: 'Identify AWS technical resources and AWS Support options.' },
    ],
  },
]
