import { useParams, Link } from "react-router";
import { CheckCircle, XCircle, AlertTriangle, ExternalLink, Copy, Check, Loader2 } from "lucide-react";
import { useState, useMemo, useEffect } from "react";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Progress } from "../components/ui/progress";
import { getAnalysisById } from "../services/analysisService";
import type { AnalysisResult, ResultType } from "../types/analysis";

function getLabelFromScore(score: number) {
  if (score >= 90) return "Highly Reliable";
  if (score >= 70) return "Likely Reliable";
  if (score >= 40) return "Needs Verification";
  return "Likely Fake";
}

function mapTypeFromLabel(label: string): ResultType {
  if (label === "Highly Reliable" || label === "Likely Reliable") return "real";
  if (label === "Likely Fake") return "fake";
  return "suspicious";
}

function getResultConfig(resultType: ResultType) {
  switch (resultType) {
    case "real":
      return {
        icon: CheckCircle,
        color: "#10B981",
        bgColor: "bg-[#10B981]/10",
        borderColor: "border-[#10B981]/30",
      };
    case "fake":
      return {
        icon: XCircle,
        color: "#EF4444",
        bgColor: "bg-[#EF4444]/10",
        borderColor: "border-[#EF4444]/30",
      };
    default:
      return {
        icon: AlertTriangle,
        color: "#F59E0B",
        bgColor: "bg-[#F59E0B]/10",
        borderColor: "border-[#F59E0B]/30",
      };
  }
}

export function ResultPage() {
  const { id } = useParams();
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [result, setResult] = useState<AnalysisResult | null>(null);

  useEffect(() => {
    let isMounted = true;

    async function load() {
      if (!id) {
        setError("Result ID is missing.");
        setLoading(false);
        return;
      }

      try {
        const response = await getAnalysisById(id);
        if (isMounted) {
          setResult(response);
        }
      } catch (err) {
        if (isMounted) {
          setError(err instanceof Error ? err.message : "Failed to load result.");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    load();

    return () => {
      isMounted = false;
    };
  }, [id]);

  const scoreLabel = result?.finalLabel || getLabelFromScore(result?.confidence || 0);
  const resultType = useMemo(() => {
    if (result?.type) return result.type;
    return mapTypeFromLabel(scoreLabel);
  }, [result?.type, scoreLabel]);

  const config = useMemo(() => getResultConfig(resultType), [resultType]);

  if (loading) {
    return (
      <div className="min-h-screen py-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-center">
          <div className="flex items-center gap-3 text-muted-foreground">
            <Loader2 className="w-5 h-5 animate-spin" />
            Loading analysis result...
          </div>
        </div>
      </div>
    );
  }

  if (error || !result) {
    return (
      <div className="min-h-screen py-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="p-8 border-[#EF4444]/30 bg-[#EF4444]/5">
            <h2 className="text-xl font-semibold text-[#EF4444] mb-2">Could not load analysis</h2>
            <p className="text-muted-foreground mb-4">{error || "Analysis result not found."}</p>
            <Link to="/submit">
              <Button className="bg-[#1E3A8A] hover:bg-[#1E3A8A]/90 text-white">Analyze Another Article</Button>
            </Link>
          </Card>
        </div>
      </div>
    );
  }

  const Icon = config.icon;

  const handleCopyBlockchainId = () => {
    navigator.clipboard.writeText(result.blockchainId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center">
          <div
            className={`inline-flex items-center justify-center w-24 h-24 rounded-full ${config.bgColor} border-4 ${config.borderColor} mb-6`}
          >
            <Icon className="w-12 h-12" style={{ color: config.color }} />
          </div>
          <h1 className="text-3xl lg:text-4xl font-bold mb-2" style={{ color: config.color }}>
            {scoreLabel}
          </h1>
          <p className="text-lg text-muted-foreground">{result.summary}</p>
        </div>

        <Card className={`p-8 shadow-xl border-2 ${config.borderColor}`}>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-semibold mb-2">Credibility Score</h3>
              <div className="flex items-end gap-3 mb-2">
                <span className="text-4xl font-bold" style={{ color: config.color }}>
                  {result.confidence}%
                </span>
                <Badge variant="outline">{scoreLabel}</Badge>
              </div>
              <Progress value={result.confidence} className="h-3" />
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-2">Source Reputation</h3>
              <p className="text-sm text-muted-foreground">Domain: {result.sourceDomain || "unknown"}</p>
              <p className="text-sm text-muted-foreground">Credibility: {result.sourceCredibility || "UNKNOWN"}</p>
              <p className="text-sm text-muted-foreground">Author: {result.author || "Unknown"}</p>
              <p className="text-sm text-muted-foreground">
                Publish Date: {result.publishDate ? new Date(result.publishDate).toLocaleString() : "Unknown"}
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-4 mt-6 border-t border-border pt-6">
            <div className="p-4 rounded-lg bg-muted/40">
              <p className="text-sm text-muted-foreground">Source Score</p>
              <p className="text-2xl font-semibold">{result.sourceScore ?? 0}</p>
            </div>
            <div className="p-4 rounded-lg bg-muted/40">
              <p className="text-sm text-muted-foreground">Cross-Source Score</p>
              <p className="text-2xl font-semibold">{result.crossSourceScore ?? 0}</p>
            </div>
            <div className="p-4 rounded-lg bg-muted/40">
              <p className="text-sm text-muted-foreground">Date Validity</p>
              <p className="text-2xl font-semibold">{result.dateValidity ?? 0}</p>
            </div>
          </div>
        </Card>

        <Card className="p-8 shadow-xl border-border">
          <h3 className="text-lg font-semibold mb-3">Cross-Source Evidence</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Sources confirming story: {result.confirmingSourceCount ?? 0}
          </p>
          <div className="space-y-3">
            {(result.confirmingSources || []).length === 0 && (
              <p className="text-sm text-muted-foreground">No confirming sources were found.</p>
            )}
            {(result.confirmingSources || []).map((source, idx) => (
              <div key={idx} className="p-3 rounded-lg border border-border bg-muted/20">
                <p className="font-medium text-sm">{source.title}</p>
                <p className="text-xs text-muted-foreground">{source.domain}</p>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-8 shadow-xl border-border">
          <h3 className="text-lg font-semibold mb-3">AI Reasoning</h3>
          {result.analysisMode === "fallback" ? (
            <p className="text-xs text-[#F59E0B] mb-4">Fallback mode active (Gemini unavailable).</p>
          ) : (
            <p className="text-xs text-[#10B981] mb-4">Gemini mode active.</p>
          )}
          <div className="space-y-3">
            {result.reasoning.map((reason, i) => (
              <div key={i} className="flex gap-3">
                <div
                  className={`flex-shrink-0 w-6 h-6 rounded-full ${config.bgColor} flex items-center justify-center text-sm font-medium mt-0.5`}
                  style={{ color: config.color }}
                >
                  {i + 1}
                </div>
                <p className="text-muted-foreground leading-relaxed">{reason}</p>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-8 shadow-xl border-border">
          <h3 className="text-lg font-semibold mb-3">Blockchain Record</h3>
          <div className="bg-muted/50 rounded-lg p-4 mb-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-muted-foreground">Verification ID</span>
              <Button variant="ghost" size="sm" onClick={handleCopyBlockchainId} className="h-8 gap-2">
                {copied ? (
                  <>
                    <Check className="w-4 h-4" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    Copy
                  </>
                )}
              </Button>
            </div>
            <code className="text-sm break-all text-muted-foreground font-mono">{result.blockchainId}</code>
          </div>

          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-muted-foreground">Timestamp</span>
              <p className="font-medium mt-1">{new Date(result.timestamp).toLocaleString()}</p>
            </div>
            <div>
              <span className="text-muted-foreground">Status</span>
              <p className="font-medium mt-1 text-[#10B981]">Confirmed</p>
            </div>
          </div>

          <div className="mt-6 flex gap-3">
            <Link to="/blockchain" className="flex-1">
              <Button variant="outline" className="w-full">
                <ExternalLink className="w-4 h-4 mr-2" />
                View Blockchain Log
              </Button>
            </Link>
            <Link to="/submit" className="flex-1">
              <Button className="w-full bg-[#1E3A8A] hover:bg-[#1E3A8A]/90 text-white">Analyze Another</Button>
            </Link>
          </div>
        </Card>
      </div>
    </div>
  );
}
