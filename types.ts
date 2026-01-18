
export enum ServiceCategory {
  FRONTEND = 'Frontend Hosting',
  BACKEND = 'Backend Hosting',
  DATABASE = 'Database',
  AUTH = 'Authentication',
  STORAGE = 'Object Storage'
}

export interface HostingService {
  name: string;
  category: ServiceCategory;
  description: string;
  freeTierLimits: string[];
  url: string;
  pros: string[];
  cons: string[];
}

export interface DeploymentStep {
  title: string;
  content: string;
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}
