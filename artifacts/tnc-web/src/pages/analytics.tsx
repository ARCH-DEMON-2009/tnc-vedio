import { Card, CardContent } from "@/components/ui/card";
import { Home, BarChart3, Clock, Users, Book, Zap } from "lucide-react";
import { useState, useEffect } from "react";

export default function AnalyticsPage() {
  const [sessions, setSessions] = useState<number>(0);
  const [studyTime, setStudyTime] = useState<number>(0);
  const [lastSession, setLastSession] = useState<string>("");

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const res = await fetch("/api/bot/leaderboard");
        const data = await res.json();
        setSessions(data?.length || 0);
        const totalTime = data?.reduce((sum: number, u: any) => sum + (u?.studyTime || 0), 0) || 0;
        setStudyTime(totalTime);
        const last = data?.[data?.length - 1];
        setLastSession(last ? `${last.username || last.telegramId} — ${last.studyTime || 0}s` : "");
      } catch (e) {
        console.error("Failed to fetch analytics", e);
      }
    };
    fetchAnalytics();
  }, []);

  return (
    <div className="min-h-screen w-full p-4 md:p-8 bg-[hsl(var(--background))]">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-[hsl(var(--foreground))] mb-2">
            Study Analytics
          </h1>
          <p className="text-[hsl(var(--muted-foreground))]">
            Track your learning progress and leaderboard position
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-baseline gap-2">
                <Home className="text-primary h-6 w-6" />
                <div>
                  <div className="text-3xl font-black" id="sessions-count">0</div>
                  <div className="text-sm text-[hsl(var(--muted-foreground))">Sessions Recorded</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-baseline gap-2">
                <Clock className="text-primary h-6 w-6" />
                <div>
                  <div className="text-3xl font-black" id="study-time">0</div>
                  <div className="text-sm text-[hsl(var(--muted-foreground))">Total Minutes</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-baseline gap-2">
                <Users className="text-primary h-6 w-6" />
                <div>
                  <div className="text-3xl font-black" id="rank-position">—</div>
                  <div className="text-sm text-[hsl(var(--muted-foreground))">Your Rank</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-baseline gap-2">
                <Zap className="text-primary h-6 w-6" />
                <div>
                  <div className="text-3xl font-black" id="top-score">0</div>
                  <div className="text-sm text-[hsl(var(--muted-foreground))">Top Score</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="border-t border-[hsl(var(--border))] pt-8">
          <h2 className="text-xl font-bold text-[hsl(var(--foreground))] mb-4">
            Recent Activity
          </h2>
          <div className="space-y-3 text-[hsl(var(--muted-foreground))]">
            <div>
              <span className="font-medium" id="recent-session">—</span>
              <span>last session</span>
            </div>
            <div>
              <span className="font-medium" id="recent-time">—</span>
              <span>study time</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}