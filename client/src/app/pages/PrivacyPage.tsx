import { Card } from "../components/ui/card";

export function PrivacyPage() {
  return (
    <div className="min-h-screen py-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <Card className="p-8 border-border">
          <h1 className="text-3xl font-bold mb-4">Privacy Policy</h1>
          <p className="text-muted-foreground">
            TruthChain AI stores account and verification data to provide analysis history, blockchain records, and dashboard insights.
          </p>
        </Card>
      </div>
    </div>
  );
}
