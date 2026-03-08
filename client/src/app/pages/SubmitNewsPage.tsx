import { useState } from "react";
import { useNavigate } from "react-router";
import { Sparkles, FileText, Link as LinkIcon, Loader2 } from "lucide-react";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { Textarea } from "../components/ui/textarea";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { createAnalysis } from "../services/analysisService";

export function SubmitNewsPage() {
  const navigate = useNavigate();
  const [articleText, setArticleText] = useState("");
  const [articleUrl, setArticleUrl] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState("");

  const handleVerify = async () => {
    setError("");
    setIsAnalyzing(true);

    try {
      const result = await createAnalysis(articleText, articleUrl);
      navigate(`/result/${result.id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to analyze article.");
      setIsAnalyzing(false);
    }
  };

  const canSubmit = articleText.trim().length > 50 || articleUrl.trim().length > 0;

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1E3A8A]/10 text-[#1E3A8A] dark:bg-[#10B981]/10 dark:text-[#10B981] border border-[#1E3A8A]/20 dark:border-[#10B981]/20 mb-6">
            <Sparkles className="w-4 h-4" />
            <span className="text-sm font-medium">AI-Powered Verification</span>
          </div>
          
          <h1 className="text-4xl lg:text-5xl font-bold mb-4">
            Verify News Article
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Submit an article to analyze its authenticity using our advanced AI detection system.
            Results are verified and stored on blockchain.
          </p>
        </div>

        {/* Main Card */}
        <Card className="p-8 shadow-xl border-border">
          <Tabs defaultValue="text" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-8">
              <TabsTrigger value="text" className="gap-2">
                <FileText className="w-4 h-4" />
                Paste Text
              </TabsTrigger>
              <TabsTrigger value="url" className="gap-2">
                <LinkIcon className="w-4 h-4" />
                Enter URL
              </TabsTrigger>
            </TabsList>

            <TabsContent value="text" className="space-y-6">
              <div className="space-y-3">
                <Label htmlFor="article-text">Article Content</Label>
                <Textarea
                  id="article-text"
                  placeholder="Paste the full article text here for AI analysis. Minimum 50 characters required for accurate verification..."
                  value={articleText}
                  onChange={(e) => setArticleText(e.target.value)}
                  className="min-h-[300px] resize-y text-base"
                  disabled={isAnalyzing}
                />
                <p className="text-sm text-muted-foreground">
                  Characters: {articleText.length} {articleText.length < 50 && `(minimum 50 required)`}
                </p>
              </div>
            </TabsContent>

            <TabsContent value="url" className="space-y-6">
              <div className="space-y-3">
                <Label htmlFor="article-url">Article URL</Label>
                <Input
                  id="article-url"
                  type="url"
                  placeholder="https://example.com/article"
                  value={articleUrl}
                  onChange={(e) => setArticleUrl(e.target.value)}
                  className="text-base"
                  disabled={isAnalyzing}
                />
                <p className="text-sm text-muted-foreground">
                  We'll fetch and analyze the article content from the provided URL
                </p>
              </div>

              {/* Example URLs */}
              <div className="bg-muted/50 rounded-lg p-4">
                <p className="text-sm font-medium mb-2">Example URLs to try:</p>
                <div className="space-y-1 text-sm text-muted-foreground">
                  <div>• https://news.example.com/breaking-story</div>
                  <div>• https://trusted-source.com/verified-article</div>
                </div>
              </div>
            </TabsContent>
          </Tabs>

          {/* Submit Button */}
          <div className="mt-8 pt-6 border-t border-border">
            {error && (
              <p className="mb-3 text-sm text-[#EF4444]">{error}</p>
            )}
            <Button
              onClick={handleVerify}
              disabled={!canSubmit || isAnalyzing}
              size="lg"
              className="w-full bg-[#1E3A8A] hover:bg-[#1E3A8A]/90 text-white gap-2"
            >
              {isAnalyzing ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Analyzing with AI...
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  Verify Now
                </>
              )}
            </Button>
          </div>

          {/* AI Analysis Animation */}
          {isAnalyzing && (
            <div className="mt-8 space-y-4 animate-in fade-in duration-500">
              <div className="bg-muted/50 rounded-lg p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">AI Analysis in Progress</span>
                  <div className="flex gap-1">
                    <div className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
                    <div className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse delay-75" />
                    <div className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse delay-150" />
                  </div>
                </div>

                <div className="space-y-3">
                  {[
                    { label: "Scanning content structure", progress: 100 },
                    { label: "Analyzing linguistic patterns", progress: 85 },
                    { label: "Verifying sources", progress: 60 },
                    { label: "Cross-referencing databases", progress: 40 },
                    { label: "Generating blockchain hash", progress: 20 },
                  ].map((step, i) => (
                    <div key={i} className="space-y-1.5">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">{step.label}</span>
                        <span className="text-[#1E3A8A] dark:text-[#10B981] font-medium">
                          {step.progress}%
                        </span>
                      </div>
                      <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-[#1E3A8A] to-[#10B981] transition-all duration-1000"
                          style={{ width: `${step.progress}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </Card>

        {/* Info Cards */}
        <div className="grid md:grid-cols-3 gap-6 mt-8">
          <Card className="p-6 text-center border-border">
            <div className="text-2xl font-bold text-[#1E3A8A] dark:text-[#10B981] mb-2">
              &lt; 5s
            </div>
            <p className="text-sm text-muted-foreground">Average Analysis Time</p>
          </Card>
          <Card className="p-6 text-center border-border">
            <div className="text-2xl font-bold text-[#1E3A8A] dark:text-[#10B981] mb-2">
              98.7%
            </div>
            <p className="text-sm text-muted-foreground">Accuracy Rate</p>
          </Card>
          <Card className="p-6 text-center border-border">
            <div className="text-2xl font-bold text-[#1E3A8A] dark:text-[#10B981] mb-2">
              100%
            </div>
            <p className="text-sm text-muted-foreground">Blockchain Verified</p>
          </Card>
        </div>
      </div>
    </div>
  );
}
