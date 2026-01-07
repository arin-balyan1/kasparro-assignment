export interface Brand {
  id: string;
  name: string;
  domain: string;
  logoUrl?: string;
}

export interface AuditSnapshot {
  visibilityScore: number;
  trustScore: number;
  keywordCoverage: number;
  lastAuditDate: string;
}

export type AuditStatus = 'pass' | 'warning' | 'critical' | 'info';

export interface AuditIssue {
  id: string;
  severity: 'critical' | 'warning' | 'info';
  title: string;
  description: string;
}

export interface AuditModule {
  id: string;
  name: string;
  description: string;
  score: number;
  status: AuditStatus;
  insights: string[];
  issues: AuditIssue[];
  recommendations: string[];
}
