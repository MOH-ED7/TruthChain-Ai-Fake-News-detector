import { Link } from "react-router";
import { ArrowRight, Shield, Sparkles, Database, CheckCircle } from "lucide-react";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { useAuth } from "../contexts/AuthContext";

export function LandingPage() {
  const { isAuthenticated } = useAuth();
  const featureCtaLink = isAuthenticated ? "/submit" : "/login";
  const blockchainCtaLink = isAuthenticated ? "/blockchain" : "/login";

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#1E3A8A]/5 via-transparent to-[#10B981]/5" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1E3A8A]/10 text-[#1E3A8A] dark:bg-[#10B981]/10 dark:text-[#10B981] border border-[#1E3A8A]/20 dark:border-[#10B981]/20">
                <Sparkles className="w-4 h-4" />
                <span className="text-sm font-medium">AI-Powered Truth Detection</span>
              </div>

              <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
                Detect Misinformation with{" "}
                <span className="bg-gradient-to-r from-[#1E3A8A] to-[#10B981] bg-clip-text text-transparent">
                  AI & Blockchain
                </span>{" "}
                Transparency
              </h1>

              <p className="text-xl text-muted-foreground leading-relaxed">
                TruthChain AI combines advanced machine learning algorithms with blockchain
                verification to provide enterprise-grade fake news detection. Every analysis is
                transparent, traceable, and trustworthy.
              </p>

              <div className="flex flex-wrap gap-4">
                <Link to={featureCtaLink}>
                  <Button size="lg" className="bg-[#1E3A8A] hover:bg-[#1E3A8A]/90 text-white gap-2">
                    Analyze News Now
                    <ArrowRight className="w-5 h-5" />
                  </Button>
                </Link>
                <Link to={blockchainCtaLink}>
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-[#1E3A8A] text-[#1E3A8A] hover:bg-[#1E3A8A]/10"
                  >
                    View Blockchain Log
                  </Button>
                </Link>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-6 pt-8">
                <div>
                  <div className="text-3xl font-bold text-[#1E3A8A] dark:text-[#10B981]">
                    98.7%
                  </div>
                  <div className="text-sm text-muted-foreground mt-1">Accuracy Rate</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-[#1E3A8A] dark:text-[#10B981]">
                    1.2M+
                  </div>
                  <div className="text-sm text-muted-foreground mt-1">Articles Analyzed</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-[#1E3A8A] dark:text-[#10B981]">
                    24/7
                  </div>
                  <div className="text-sm text-muted-foreground mt-1">Real-time Detection</div>
                </div>
              </div>
            </div>

            {/* Right Visual */}
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-[#1E3A8A] to-[#10B981] p-1">
                <div className="bg-card rounded-xl p-8">
                  <div className="space-y-4">
                    {/* AI Scanning Animation */}
                    <div className="bg-muted/50 rounded-lg p-6 space-y-3">
                      <div className="flex items-center gap-3">
                        <div className="w-3 h-3 rounded-full bg-[#10B981] animate-pulse" />
                        <span className="text-sm text-muted-foreground">AI Analyzing Article...</span>
                      </div>
                      <div className="h-2 bg-muted rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-[#1E3A8A] to-[#10B981] animate-pulse"
                          style={{ width: "75%" }}
                        />
                      </div>
                    </div>

                    {/* Sample Results */}
                    <div className="grid gap-2">
                      {[
                        { label: "Source Credibility", value: "High", color: "#10B981" },
                        { label: "Fact Verification", value: "Confirmed", color: "#10B981" },
                        { label: "Language Analysis", value: "Neutral", color: "#1E3A8A" },
                        { label: "Cross-Reference", value: "Verified", color: "#10B981" },
                      ].map((item, i) => (
                        <div key={i} className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">{item.label}</span>
                          <span style={{ color: item.color }} className="font-medium">
                            {item.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Why Choose TruthChain AI?
            </h2>
            <p className="text-lg text-muted-foreground">
              Industry-leading technology that governments and enterprises trust
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-8 hover:shadow-lg transition-shadow border-border">
              <div className="w-12 h-12 rounded-lg bg-[#1E3A8A]/10 flex items-center justify-center mb-6">
                <Sparkles className="w-6 h-6 text-[#1E3A8A]" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Advanced AI Detection</h3>
              <p className="text-muted-foreground leading-relaxed">
                Our proprietary AI model analyzes linguistic patterns, source credibility, and
                cross-references multiple databases to detect misinformation with 98.7% accuracy.
              </p>
            </Card>

            <Card className="p-8 hover:shadow-lg transition-shadow border-border">
              <div className="w-12 h-12 rounded-lg bg-[#10B981]/10 flex items-center justify-center mb-6">
                <Database className="w-6 h-6 text-[#10B981]" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Blockchain Transparency</h3>
              <p className="text-muted-foreground leading-relaxed">
                Every analysis is recorded on an immutable blockchain ledger, ensuring complete
                transparency and allowing anyone to verify our findings independently.
              </p>
            </Card>

            <Card className="p-8 hover:shadow-lg transition-shadow border-border">
              <div className="w-12 h-12 rounded-lg bg-[#1E3A8A]/10 flex items-center justify-center mb-6">
                <Shield className="w-6 h-6 text-[#1E3A8A]" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Enterprise Security</h3>
              <p className="text-muted-foreground leading-relaxed">
                Built for government and enterprise use with SOC 2 compliance, end-to-end
                encryption, and comprehensive audit trails for complete peace of mind.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              How It Works
            </h2>
            <p className="text-lg text-muted-foreground">
              Simple, fast, and transparent verification in three steps
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                title: "Submit Article",
                description: "Paste the article text or URL you want to verify",
              },
              {
                step: "02",
                title: "AI Analysis",
                description: "Our AI analyzes content, sources, and cross-references facts",
              },
              {
                step: "03",
                title: "Get Results",
                description: "Receive instant results with blockchain verification",
              },
            ].map((item, i) => (
              <div key={i} className="text-center">
                <div className="inline-flex w-16 h-16 items-center justify-center rounded-full bg-gradient-to-br from-[#1E3A8A] to-[#10B981] text-white text-xl font-bold mb-6">
                  {item.step}
                </div>
                <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                <p className="text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-[#1E3A8A] to-[#10B981] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Ready to Combat Misinformation?
          </h2>
          <p className="text-lg mb-8 text-white/90">
            Join thousands of organizations using TruthChain AI to verify news and protect their communities
          </p>
          <Link to={featureCtaLink}>
            <Button
              size="lg"
              className="bg-white text-[#1E3A8A] hover:bg-white/90 gap-2"
            >
              Start Analyzing Now
              <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
