export type ResultType = "real" | "fake" | "suspicious";

export interface ConfirmingSource {
  title: string;
  url: string;
  domain: string;
  reputable: boolean;
}

export interface AnalysisResult {
  id: string;
  type: ResultType;
  confidence: number;
  finalLabel?: "Highly Reliable" | "Likely Reliable" | "Needs Verification" | "Likely Fake";
  title: string;
  summary: string;
  reasoning: string[];
  blockchainId: string;
  timestamp: string;
  sources: string[];
  analysisMode?: "gemini" | "fallback";
  sourceDomain?: string;
  sourceCredibility?: "HIGH" | "MEDIUM" | "LOW" | "UNKNOWN";
  sourceScore?: number;
  claimConsistency?: number;
  crossSourceScore?: number;
  dateValidity?: number;
  publishDate?: string;
  author?: string;
  confirmingSources?: ConfirmingSource[];
  confirmingSourceCount?: number;
}

export interface AnalysisListResponse {
  items: AnalysisResult[];
}

export interface DashboardMetrics {
  totalVerifications: number;
  accuracyRate: number;
  fakeDetected: number;
  dailyAverage: number;
}

export interface DashboardRecentActivity {
  id: string;
  article: string;
  result: ResultType;
  confidence: number;
  timestamp: string;
  color: string;
}

export interface DashboardStatsResponse {
  scope?: "all_users";
  metrics: DashboardMetrics;
  classificationData: Array<{ name: string; value: number; color: string }>;
  monthlyData: Array<{
    month: string;
    verifications: number;
    real: number;
    fake: number;
    suspicious: number;
  }>;
  dailyActivityData: Array<{ hour: string; count: number }>;
  recentActivity: DashboardRecentActivity[];
}

export interface BlockchainEntry {
  id: string;
  resultId?: string;
  hash: string;
  classification: ResultType;
  confidence: number;
  finalLabel?: string | null;
  timestamp: string;
  status: "confirmed" | "pending";
  articlePreview: string;
  articleUrl?: string;
}

export interface BlockchainLogResponse {
  stats: { total: number; real: number; fake: number; suspicious: number };
  items: BlockchainEntry[];
}
