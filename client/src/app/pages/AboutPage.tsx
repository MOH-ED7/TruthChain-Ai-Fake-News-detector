import { ShieldCheck, Sparkles, Database, Eye } from "lucide-react";
import { Card } from "../components/ui/card";

export function AboutPage() {
  return (
    <div className="min-h-screen py-12 bg-gradient-to-br from-background via-background to-[#1E3A8A]/5">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="relative overflow-hidden rounded-2xl border border-border bg-gradient-to-r from-[#1E3A8A]/10 to-[#10B981]/10 p-8 lg:p-12">
          <div className="absolute -right-14 -top-14 h-48 w-48 rounded-full bg-[#10B981]/20 blur-2xl" />
          <div className="absolute -left-10 -bottom-10 h-40 w-40 rounded-full bg-[#1E3A8A]/20 blur-2xl" />
          <div className="relative">
            <p className="text-sm font-medium text-[#1E3A8A] dark:text-[#10B981] mb-2">About TruthChain AI</p>
            <h1 className="text-4xl lg:text-5xl font-bold leading-tight mb-4">
              Built For Clear, Trustworthy
              <span className="bg-gradient-to-r from-[#1E3A8A] to-[#10B981] bg-clip-text text-transparent"> News Verification</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-3xl">
              TruthChain AI combines credibility scoring, cross-source validation, AI claim analysis, and blockchain records
              so users can make informed decisions with transparent evidence.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <Card className="p-6 border-border">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-[#1E3A8A]/10 flex items-center justify-center">
                <ShieldCheck className="w-5 h-5 text-[#1E3A8A]" />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Credibility First</h3>
                <p className="text-muted-foreground">
                  We don’t rely on one signal. Source reputation, date validity, cross-source evidence, and claim consistency
                  are combined into one clear score.
                </p>
              </div>
            </div>
          </Card>

          <Card className="p-6 border-border">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-[#10B981]/10 flex items-center justify-center">
                <Eye className="w-5 h-5 text-[#10B981]" />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Transparent Reasoning</h3>
                <p className="text-muted-foreground">
                  Every result includes visible reasoning and evidence links, so users understand why an article is labeled
                  reliable, suspicious, or likely fake.
                </p>
              </div>
            </div>
          </Card>

          <Card className="p-6 border-border">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-[#1E3A8A]/10 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-[#1E3A8A]" />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">AI-Assisted Analysis</h3>
                <p className="text-muted-foreground">
                  Gemini is used for claim extraction and reasoning quality, while final decisions are determined by a
                  multi-signal scoring system.
                </p>
              </div>
            </div>
          </Card>

          <Card className="p-6 border-border">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-[#10B981]/10 flex items-center justify-center">
                <Database className="w-5 h-5 text-[#10B981]" />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Blockchain Traceability</h3>
                <p className="text-muted-foreground">
                  Verification records are stored with immutable references for auditing and accountability.
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
