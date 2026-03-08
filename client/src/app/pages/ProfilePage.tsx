import { useEffect, useMemo, useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { User, Mail, Shield, Calendar, Award, CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Avatar, AvatarFallback } from "../components/ui/avatar";
import { Badge } from "../components/ui/badge";
import { Separator } from "../components/ui/separator";
import { updateMyProfile } from "../services/userService";
import { getAnalysisHistory } from "../services/analysisService";

export function ProfilePage() {
  const { user, updateCurrentUser } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [historyCount, setHistoryCount] = useState(0);
  const [realCount, setRealCount] = useState(0);

  useEffect(() => {
    setName(user?.name || "");
    setEmail(user?.email || "");
  }, [user?.name, user?.email]);

  useEffect(() => {
    getAnalysisHistory(true, 500)
      .then((data) => {
        setHistoryCount(data.items.length);
        setRealCount(data.items.filter((item) => item.type === "real").length);
      })
      .catch(() => {
        setHistoryCount(0);
        setRealCount(0);
      });
  }, []);

  const accuracyRate = useMemo(() => {
    if (!historyCount) {
      return 0;
    }
    return Number(((realCount / historyCount) * 100).toFixed(1));
  }, [historyCount, realCount]);

  const handleSave = async () => {
    setIsSaving(true);
    try {
      const response = await updateMyProfile(name, email);
      updateCurrentUser(response.user);
      setIsEditing(false);
    } catch {
      // For Google-only auth without backend token, still update local user profile.
      if (user) {
        updateCurrentUser({ ...user, name, email });
        setIsEditing(false);
      }
    } finally {
      setIsSaving(false);
    }
  };

  const getInitials = (fullName: string) => {
    return fullName
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const userStats = {
    verificationsCount: historyCount,
    accuracyRate,
    memberSince: "2026",
    trustScore: Math.min(1000, 500 + historyCount * 7),
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-gradient-to-br from-background via-background to-[#1E3A8A]/5">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Profile</h1>
          <p className="text-muted-foreground">Manage your account information and preferences</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1">
            <Card className="border-2">
              <CardContent className="pt-6">
                <div className="flex flex-col items-center text-center space-y-4">
                  <Avatar className="w-24 h-24">
                    <AvatarFallback className="bg-gradient-to-br from-[#1E3A8A] to-[#10B981] text-white text-2xl">
                      {getInitials(user?.name || "User")}
                    </AvatarFallback>
                  </Avatar>

                  <div>
                    <h3 className="text-xl font-semibold">{user?.name}</h3>
                    <p className="text-sm text-muted-foreground">{user?.email}</p>
                  </div>

                  <Badge
                    variant="outline"
                    className="border-[#1E3A8A] text-[#1E3A8A] dark:border-[#10B981] dark:text-[#10B981]"
                  >
                    {user?.role === "admin" ? "Administrator" : "Verified User"}
                  </Badge>

                  <Separator />

                  <div className="w-full space-y-3 text-sm">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Calendar className="w-4 h-4" />
                      <span>Joined {userStats.memberSince}</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Shield className="w-4 h-4" />
                      <span>Trust Score: {userStats.trustScore}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 mt-6">
              <CardHeader>
                <CardTitle className="text-lg">Activity Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Verifications</span>
                  <span className="font-semibold">{userStats.verificationsCount}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Accuracy Rate</span>
                  <span className="font-semibold text-[#10B981]">{userStats.accuracyRate}%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Trust Score</span>
                  <span className="font-semibold">{userStats.trustScore}</span>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-2 space-y-6">
            <Card className="border-2">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Personal Information</CardTitle>
                    <CardDescription>Update your personal details</CardDescription>
                  </div>
                  {!isEditing ? (
                    <Button
                      variant="outline"
                      onClick={() => setIsEditing(true)}
                      className="border-[#1E3A8A] text-[#1E3A8A] hover:bg-[#1E3A8A]/10"
                    >
                      Edit Profile
                    </Button>
                  ) : (
                    <div className="flex gap-2">
                      <Button variant="outline" onClick={() => setIsEditing(false)} disabled={isSaving}>
                        Cancel
                      </Button>
                      <Button
                        onClick={handleSave}
                        className="bg-[#1E3A8A] hover:bg-[#1E3A8A]/90 text-white"
                        disabled={isSaving}
                      >
                        {isSaving ? (
                          <>
                            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                            Saving...
                          </>
                        ) : (
                          <>
                            <CheckCircle2 className="w-4 h-4 mr-2" />
                            Save Changes
                          </>
                        )}
                      </Button>
                    </div>
                  )}
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input
                        id="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        disabled={!isEditing}
                        className="pl-10"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input
                        id="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        disabled={!isEditing}
                        className="pl-10"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="userId">User ID</Label>
                  <Input id="userId" value={user?.id} disabled className="font-mono text-sm" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="role">Account Type</Label>
                  <Input id="role" value={user?.role === "admin" ? "Administrator" : "Standard User"} disabled />
                </div>
              </CardContent>
            </Card>

            <Card className="border-2">
              <CardHeader>
                <CardTitle>Achievements</CardTitle>
                <CardDescription>Your verification milestones</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="flex items-center gap-3 p-4 rounded-lg bg-[#10B981]/10 border border-[#10B981]/20">
                    <div className="w-12 h-12 rounded-full bg-[#10B981]/20 flex items-center justify-center">
                      <Award className="w-6 h-6 text-[#10B981]" />
                    </div>
                    <div>
                      <p className="font-semibold">Truth Seeker</p>
                      <p className="text-xs text-muted-foreground">{Math.max(0, historyCount)}+ Verifications</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-4 rounded-lg bg-[#1E3A8A]/10 border border-[#1E3A8A]/20">
                    <div className="w-12 h-12 rounded-full bg-[#1E3A8A]/20 flex items-center justify-center">
                      <Shield className="w-6 h-6 text-[#1E3A8A]" />
                    </div>
                    <div>
                      <p className="font-semibold">Accuracy Expert</p>
                      <p className="text-xs text-muted-foreground">{accuracyRate}% Accuracy</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-4 rounded-lg bg-[#F59E0B]/10 border border-[#F59E0B]/20">
                    <div className="w-12 h-12 rounded-full bg-[#F59E0B]/20 flex items-center justify-center">
                      <CheckCircle2 className="w-6 h-6 text-[#F59E0B]" />
                    </div>
                    <div>
                      <p className="font-semibold">Early Adopter</p>
                      <p className="text-xs text-muted-foreground">Joined in 2026</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-4 rounded-lg border-2 border-dashed opacity-50">
                    <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center">
                      <Award className="w-6 h-6 text-muted-foreground" />
                    </div>
                    <div>
                      <p className="font-semibold text-muted-foreground">Legend</p>
                      <p className="text-xs text-muted-foreground">100 Verifications</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
