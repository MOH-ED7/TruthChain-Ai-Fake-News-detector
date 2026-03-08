import { useEffect, useState } from "react";
import { Moon, Sun, Settings } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Switch } from "../components/ui/switch";
import { Label } from "../components/ui/label";

export function SettingsPage() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const dark = localStorage.getItem("truthchain_theme") === "dark";
    setIsDark(dark);
  }, []);

  const onToggleTheme = (checked: boolean) => {
    setIsDark(checked);
    localStorage.setItem("truthchain_theme", checked ? "dark" : "light");
    if (checked) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    window.dispatchEvent(new Event("theme-change"));
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-gradient-to-br from-background via-background to-[#10B981]/5">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-[#1E3A8A] flex items-center justify-center">
              <Settings className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-4xl font-bold">Settings</h1>
          </div>
          <p className="text-muted-foreground">Customize your display mode</p>
        </div>

        <Card className="border-2">
          <CardHeader>
            <CardTitle>Color Mode</CardTitle>
            <CardDescription>Switch between light and dark themes</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between rounded-lg border border-border p-4">
              <div className="flex items-center gap-3">
                {isDark ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
                <div>
                  <Label htmlFor="theme-mode" className="text-base">
                    {isDark ? "Dark Mode" : "Light Mode"}
                  </Label>
                  <p className="text-sm text-muted-foreground">Instantly updates the whole app</p>
                </div>
              </div>
              <Switch id="theme-mode" checked={isDark} onCheckedChange={onToggleTheme} />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
