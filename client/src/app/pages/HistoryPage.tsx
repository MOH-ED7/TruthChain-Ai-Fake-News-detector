import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router";
import {
  History,
  Search,
  Filter,
  Download,
  Calendar,
  TrendingUp,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Loader2,
} from "lucide-react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Badge } from "../components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Separator } from "../components/ui/separator";
import { getAnalysisHistory } from "../services/analysisService";
import type { AnalysisResult } from "../types/analysis";

interface VerificationRecord {
  id: string;
  date: string;
  headline: string;
  result: "real" | "fake" | "suspicious";
  confidence: number;
  blockchainId: string;
}

export function HistoryPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [sortBy, setSortBy] = useState("recent");
  const [records, setRecords] = useState<VerificationRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getAnalysisHistory(true, 500)
      .then((response) => {
        const mapped: VerificationRecord[] = response.items.map((item: AnalysisResult) => ({
          id: item.id,
          date: item.timestamp,
          headline: item.title,
          result: item.type,
          confidence: item.confidence,
          blockchainId: item.blockchainId,
        }));
        setRecords(mapped);
      })
      .catch((err) => setError(err instanceof Error ? err.message : "Failed to load history."))
      .finally(() => setLoading(false));
  }, []);

  const getResultColor = (result: string) => {
    switch (result) {
      case "real":
        return { bg: "bg-[#10B981]/10", border: "border-[#10B981]/20", text: "text-[#10B981]" };
      case "fake":
        return { bg: "bg-[#EF4444]/10", border: "border-[#EF4444]/20", text: "text-[#EF4444]" };
      default:
        return { bg: "bg-[#F59E0B]/10", border: "border-[#F59E0B]/20", text: "text-[#F59E0B]" };
    }
  };

  const getResultIcon = (result: string) => {
    switch (result) {
      case "real":
        return <CheckCircle className="w-4 h-4" />;
      case "fake":
        return <XCircle className="w-4 h-4" />;
      default:
        return <AlertTriangle className="w-4 h-4" />;
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const filteredRecords = useMemo(() => {
    return records
      .filter((record) => {
        const matchesSearch = record.headline.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesFilter = filterStatus === "all" || record.result === filterStatus;
        return matchesSearch && matchesFilter;
      })
      .sort((a, b) => {
        if (sortBy === "recent") {
          return new Date(b.date).getTime() - new Date(a.date).getTime();
        }
        if (sortBy === "oldest") {
          return new Date(a.date).getTime() - new Date(b.date).getTime();
        }
        if (sortBy === "confidence") {
          return b.confidence - a.confidence;
        }
        return 0;
      });
  }, [records, searchQuery, filterStatus, sortBy]);

  const stats = {
    total: records.length,
    real: records.filter((r) => r.result === "real").length,
    fake: records.filter((r) => r.result === "fake").length,
    suspicious: records.filter((r) => r.result === "suspicious").length,
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-gradient-to-br from-background via-background to-[#1E3A8A]/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#1E3A8A] to-[#10B981] flex items-center justify-center">
              <History className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-4xl font-bold">Verification History</h1>
          </div>
          <p className="text-muted-foreground">View and manage your past news verifications</p>
          {error && <p className="text-sm text-[#EF4444] mt-2">{error}</p>}
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Card className="border-2">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total</p>
                  <p className="text-2xl font-bold">{stats.total}</p>
                </div>
                <TrendingUp className="w-8 h-8 text-[#1E3A8A]" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 border-[#10B981]/20">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Real News</p>
                  <p className="text-2xl font-bold text-[#10B981]">{stats.real}</p>
                </div>
                <CheckCircle className="w-8 h-8 text-[#10B981]" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 border-[#EF4444]/20">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Fake News</p>
                  <p className="text-2xl font-bold text-[#EF4444]">{stats.fake}</p>
                </div>
                <XCircle className="w-8 h-8 text-[#EF4444]" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 border-[#F59E0B]/20">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Suspicious</p>
                  <p className="text-2xl font-bold text-[#F59E0B]">{stats.suspicious}</p>
                </div>
                <AlertTriangle className="w-8 h-8 text-[#F59E0B]" />
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="border-2 mb-6">
          <CardHeader>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <CardTitle>All Verifications</CardTitle>
                <CardDescription>{filteredRecords.length} results found</CardDescription>
              </div>
              <Button variant="outline" className="gap-2" disabled>
                <Download className="w-4 h-4" />
                Export History
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search verifications..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>

              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger className="w-full sm:w-[180px]">
                  <Filter className="w-4 h-4 mr-2" />
                  <SelectValue placeholder="Filter" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Results</SelectItem>
                  <SelectItem value="real">Real News</SelectItem>
                  <SelectItem value="fake">Fake News</SelectItem>
                  <SelectItem value="suspicious">Suspicious</SelectItem>
                </SelectContent>
              </Select>

              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-full sm:w-[180px]">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="recent">Most Recent</SelectItem>
                  <SelectItem value="oldest">Oldest First</SelectItem>
                  <SelectItem value="confidence">Highest Confidence</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-4">
          {loading ? (
            <Card className="border-2">
              <CardContent className="py-12 flex items-center justify-center gap-2 text-muted-foreground">
                <Loader2 className="w-5 h-5 animate-spin" /> Loading history...
              </CardContent>
            </Card>
          ) : (
            filteredRecords.map((record) => {
              const colors = getResultColor(record.result);
              return (
                <Card key={record.id} className="border-2 hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                      <div className="flex-1 space-y-3">
                        <div className="flex items-start gap-3">
                          <div className={`mt-1 p-2 rounded-lg ${colors.bg} ${colors.border} border`}>
                            <div className={colors.text}>{getResultIcon(record.result)}</div>
                          </div>
                          <div className="flex-1">
                            <h3 className="font-semibold text-lg mb-2">{record.headline}</h3>
                            <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                              <div className="flex items-center gap-1">
                                <Calendar className="w-4 h-4" />
                                {formatDate(record.date)}
                              </div>
                              <Separator orientation="vertical" className="h-4" />
                              <span className="font-mono text-xs">ID: {record.id}</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-col items-start lg:items-end gap-3">
                        <Badge variant="outline" className={`${colors.bg} ${colors.border} ${colors.text} capitalize`}>
                          {record.result} - {record.confidence}% confidence
                        </Badge>
                        <div className="flex gap-2">
                          <Link to={`/result/${record.id}`}>
                            <Button variant="outline" size="sm">
                              View Details
                            </Button>
                          </Link>
                          <Link to={`/blockchain?tx=${record.blockchainId}`}>
                            <Button
                              variant="outline"
                              size="sm"
                              className="border-[#1E3A8A] text-[#1E3A8A] hover:bg-[#1E3A8A]/10"
                            >
                              Blockchain
                            </Button>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })
          )}

          {!loading && filteredRecords.length === 0 && (
            <Card className="border-2">
              <CardContent className="py-12">
                <div className="text-center space-y-3">
                  <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto">
                    <Search className="w-8 h-8 text-muted-foreground" />
                  </div>
                  <h3 className="font-semibold text-lg">No results found</h3>
                  <p className="text-muted-foreground">Try adjusting your search or filter criteria</p>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
