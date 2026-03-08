import { useEffect, useState } from "react";
import { Database, CheckCircle, XCircle, AlertTriangle, ExternalLink, Loader2 } from "lucide-react";
import { Link } from "react-router";
import { Card } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { getBlockchainLog } from "../services/analysisService";
import type { BlockchainEntry } from "../types/analysis";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../components/ui/table";

export function BlockchainPage() {
  const [entries, setEntries] = useState<BlockchainEntry[]>([]);
  const [stats, setStats] = useState({ total: 0, real: 0, fake: 0, suspicious: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getBlockchainLog(100)
      .then((response) => {
        setEntries(response.items);
        setStats(response.stats);
      })
      .catch((err) => setError(err instanceof Error ? err.message : "Failed to load blockchain log."))
      .finally(() => setLoading(false));
  }, []);

  const getClassificationBadge = (
    classification: BlockchainEntry["classification"],
    confidence: number,
    finalLabel?: string | null
  ) => {
    switch (classification) {
      case "real":
        return (
          <div className="flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-[#10B981]" />
            <Badge className="bg-[#10B981]/10 text-[#10B981] hover:bg-[#10B981]/20 border-[#10B981]/30">
              {finalLabel || "Real"} ({confidence}%)
            </Badge>
          </div>
        );
      case "fake":
        return (
          <div className="flex items-center gap-2">
            <XCircle className="w-4 h-4 text-[#EF4444]" />
            <Badge className="bg-[#EF4444]/10 text-[#EF4444] hover:bg-[#EF4444]/20 border-[#EF4444]/30">
              {finalLabel || "Fake"} ({confidence}%)
            </Badge>
          </div>
        );
      default:
        return (
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-[#F59E0B]" />
            <Badge className="bg-[#F59E0B]/10 text-[#F59E0B] hover:bg-[#F59E0B]/20 border-[#F59E0B]/30">
              {finalLabel || "Suspicious"} ({confidence}%)
            </Badge>
          </div>
        );
    }
  };

  const formatDate = (timestamp: string) => {
    const date = new Date(timestamp);
    return date.toLocaleString("en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const total = stats.total || 1;
  const realPct = Math.round((stats.real / total) * 100);
  const fakePct = Math.round((stats.fake / total) * 100);
  const suspiciousPct = Math.round((stats.suspicious / total) * 100);

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-lg bg-[#1E3A8A]/10 flex items-center justify-center">
              <Database className="w-6 h-6 text-[#1E3A8A]" />
            </div>
            <div>
              <h1 className="text-4xl font-bold">Blockchain Verification Log</h1>
              <p className="text-muted-foreground mt-1">Immutable record of your AI analysis results</p>
            </div>
          </div>
          {error && <p className="text-sm text-[#EF4444]">{error}</p>}
        </div>

        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card className="p-6 border-border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Total Verifications</p>
                <p className="text-2xl font-bold">{stats.total.toLocaleString()}</p>
              </div>
              <Database className="w-8 h-8 text-[#1E3A8A]" />
            </div>
          </Card>

          <Card className="p-6 border-border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Real News</p>
                <p className="text-2xl font-bold text-[#10B981]">{realPct}%</p>
              </div>
              <CheckCircle className="w-8 h-8 text-[#10B981]" />
            </div>
          </Card>

          <Card className="p-6 border-border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Fake News</p>
                <p className="text-2xl font-bold text-[#EF4444]">{fakePct}%</p>
              </div>
              <XCircle className="w-8 h-8 text-[#EF4444]" />
            </div>
          </Card>

          <Card className="p-6 border-border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Suspicious</p>
                <p className="text-2xl font-bold text-[#F59E0B]">{suspiciousPct}%</p>
              </div>
              <AlertTriangle className="w-8 h-8 text-[#F59E0B]" />
            </div>
          </Card>
        </div>

        <Card className="shadow-xl border-border overflow-hidden">
          <div className="p-6 border-b border-border bg-muted/30">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-semibold">Recent Verifications</h2>
                <p className="text-sm text-muted-foreground mt-1">Latest entries on the blockchain ledger</p>
              </div>
              <Badge variant="outline" className="gap-2">
                <div className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
                Live
              </Badge>
            </div>
          </div>

          <div className="overflow-x-auto">
            {loading ? (
              <div className="p-6 flex items-center gap-2 text-muted-foreground">
                <Loader2 className="w-5 h-5 animate-spin" /> Loading blockchain log...
              </div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow className="bg-muted/50">
                    <TableHead className="font-semibold">Article Hash</TableHead>
                    <TableHead className="font-semibold">Classification</TableHead>
                    <TableHead className="font-semibold">Article Preview</TableHead>
                    <TableHead className="font-semibold">Timestamp</TableHead>
                    <TableHead className="font-semibold">Status</TableHead>
                    <TableHead className="font-semibold text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {entries.map((entry) => (
                    <TableRow key={entry.id} className="hover:bg-muted/30 transition-colors">
                      <TableCell className="font-mono text-sm">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 rounded-full bg-[#1E3A8A]" />
                          <span className="text-muted-foreground">{entry.hash.substring(0, 12)}...</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        {getClassificationBadge(entry.classification, entry.confidence, entry.finalLabel)}
                      </TableCell>
                      <TableCell>
                        <div className="max-w-xs truncate text-muted-foreground">{entry.articlePreview}</div>
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">{formatDate(entry.timestamp)}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className="bg-[#10B981]/10 text-[#10B981] border-[#10B981]/30">
                          <CheckCircle className="w-3 h-3 mr-1" />
                          {entry.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Link
                            to={`/result/${entry.resultId || entry.id}`}
                            className="text-[#1E3A8A] hover:text-[#10B981] transition-colors"
                            title="Open verification result"
                          >
                            <ExternalLink className="w-4 h-4" />
                          </Link>
                          {entry.articleUrl ? (
                            <a
                              href={entry.articleUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="text-[#1E3A8A] hover:text-[#10B981] transition-colors text-xs underline"
                              title="Open original article"
                            >
                              Source
                            </a>
                          ) : null}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </div>
        </Card>

        <Card className="mt-8 p-8 border-border bg-gradient-to-br from-[#1E3A8A]/5 to-[#10B981]/5">
          <div className="text-center max-w-3xl mx-auto">
            <h3 className="text-xl font-semibold mb-3">Why Blockchain Verification?</h3>
            <p className="text-muted-foreground leading-relaxed">
              Every analysis performed by TruthChain AI is permanently recorded on an immutable blockchain ledger. This
              ensures transparency and prevents tampering with verification outcomes.
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}
