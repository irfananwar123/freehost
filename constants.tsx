
import React from 'react';
import { ServiceCategory, HostingService } from './types';

export const POPULAR_SERVICES: HostingService[] = [
  {
    name: 'Render',
    category: ServiceCategory.BACKEND,
    description: 'A unified cloud to build and run all your apps and websites.',
    freeTierLimits: ['Spin down after 15m inactivity', '512MB RAM', 'Shared CPU'],
    url: 'https://render.com',
    pros: ['Auto-deploys from GitHub', 'Built-in SSL', 'Easy setup'],
    cons: ['Cold starts (15-30s lag)', 'Database sleeps after 90 days']
  },
  {
    name: 'Vercel',
    category: ServiceCategory.FRONTEND,
    description: 'The best place to deploy your Frontend apps.',
    freeTierLimits: ['Unlimited personal projects', 'Serverless functions included'],
    url: 'https://vercel.com',
    pros: ['Incredible performance', 'Global Edge Network', 'Zero config'],
    cons: ['Prohibitive cost if scaling out of free tier', 'Strictly for frontends/serverless']
  },
  {
    name: 'Supabase',
    category: ServiceCategory.DATABASE,
    description: 'The open source Firebase alternative.',
    freeTierLimits: ['500MB DB', '5GB Storage', '50k Monthly Active Users'],
    url: 'https://supabase.com',
    pros: ['PostgreSQL', 'Realtime features', 'Built-in Auth'],
    cons: ['Project pauses after 1 week of inactivity']
  },
  {
    name: 'Neon',
    category: ServiceCategory.DATABASE,
    description: 'Serverless Postgres built for scale.',
    freeTierLimits: ['0.5GB Storage', 'Shared compute'],
    url: 'https://neon.tech',
    pros: ['Serverless Postgres', 'Database branching', 'No manual scaling'],
    cons: ['Limited storage on free tier']
  },
  {
    name: 'GitHub Pages',
    category: ServiceCategory.FRONTEND,
    description: 'Host directly from your GitHub repository.',
    freeTierLimits: ['Static sites only', '1GB Storage'],
    url: 'https://pages.github.com',
    pros: ['Free forever', 'Simple integration', 'Custom domains'],
    cons: ['No backend processing', 'No server-side code']
  }
];
