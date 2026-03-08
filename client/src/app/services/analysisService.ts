import type {
  AnalysisListResponse,
  AnalysisResult,
  BlockchainLogResponse,
  DashboardStatsResponse,
} from "../types/analysis";
import { apiRequest } from "./api";

export function createAnalysis(articleText: string, articleUrl: string) {
  return apiRequest<AnalysisResult>("/analysis", {
    method: "POST",
    body: { articleText, articleUrl },
  });
}

export function getAnalysisById(id: string) {
  return apiRequest<AnalysisResult>(`/analysis/${id}`);
}

export function getAnalysisHistory(mine = false, limit = 100) {
  return apiRequest<AnalysisListResponse>(`/analysis?mine=${mine}&limit=${limit}`);
}

export function getDashboardStats() {
  return apiRequest<DashboardStatsResponse>("/analysis/stats/dashboard");
}

export function getBlockchainLog(limit = 50) {
  return apiRequest<BlockchainLogResponse>(`/analysis/blockchain?limit=${limit}`);
}
