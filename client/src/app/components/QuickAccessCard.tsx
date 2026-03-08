import { Link } from "react-router";
import { History, Settings, User, TrendingUp } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { useAuth } from "../contexts/AuthContext";

export function QuickAccessCard() {
  const { user } = useAuth();

  return (
    <Card className="border-2">
      <CardHeader>
        <CardTitle>Welcome back, {user?.name?.split(" ")[0]}!</CardTitle>
        <CardDescription>Quick access to your account</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-3">
          <Link to="/profile">
            <Button variant="outline" className="w-full justify-start gap-2">
              <User className="w-4 h-4" />
              Profile
            </Button>
          </Link>
          <Link to="/history">
            <Button variant="outline" className="w-full justify-start gap-2">
              <History className="w-4 h-4" />
              History
            </Button>
          </Link>
          <Link to="/settings">
            <Button variant="outline" className="w-full justify-start gap-2">
              <Settings className="w-4 h-4" />
              Settings
            </Button>
          </Link>
          <Link to="/admin">
            <Button variant="outline" className="w-full justify-start gap-2">
              <TrendingUp className="w-4 h-4" />
              Dashboard
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
