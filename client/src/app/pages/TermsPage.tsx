import { Card } from "../components/ui/card";

export function TermsPage() {
  return (
    <div className="min-h-screen py-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <Card className="p-8 border-border">
          <h1 className="text-3xl font-bold mb-4">Terms of Service</h1>
          <p className="text-muted-foreground">
            By using TruthChain AI, you agree to use the platform responsibly and verify critical decisions with trusted sources.
          </p>
        </Card>
      </div>
    </div>
  );
}
