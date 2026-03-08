import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Button } from "../components/ui/button";

export function FeedbackPage() {
  return (
    <div className="min-h-screen py-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <Card className="border-2">
          <CardHeader>
            <CardTitle>Feedback</CardTitle>
            <CardDescription>Help us improve verification quality and product experience.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Feedback Type</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="bug">Bug Report</SelectItem>
                  <SelectItem value="feature">Feature Request</SelectItem>
                  <SelectItem value="model">Model Quality</SelectItem>
                  <SelectItem value="ui">UI/UX</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Details</Label>
              <Textarea placeholder="Share your feedback..." className="min-h-40" />
            </div>
            <Button className="bg-[#1E3A8A] hover:bg-[#1E3A8A]/90 text-white">Submit Feedback</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
