import { useEffect, useState } from "react";   // ✅ FIX
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import StatCard from "@/components/StatCard";
import { Trophy, Users, Shield, TrendingUp, Award } from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import heroImage from "@/assets/kabaddi-hero.jpg";
import { supabase } from "@/integrations/supabase/client";

const Home = () => {
  const { user } = useAuth();

  // ✅ Stats state
  const [teamCount, setTeamCount] = useState(0);
  const [playerCount, setPlayerCount] = useState(0);
  const [matchCount, setMatchCount] = useState(0);

  // ✅ Fetch stats (NO recursion)
  useEffect(() => {
    const fetchStats = async () => {
      // Teams
      const { count: teamsCount } = await supabase
        .from("teams")
        .select("*", { count: "exact", head: true });
      setTeamCount(teamsCount || 0);

      // Players
      const { count: playersCount } = await supabase
        .from("players")
        .select("*", { count: "exact", head: true });
      setPlayerCount(playersCount || 0);

    };

    fetchStats();
  }, []);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section
        className="relative h-screen flex items-center justify-center overflow-hidden"
        style={{
          backgroundImage: `url(${heroImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-gradient-hero opacity-80"></div>
        <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
            Pro<span className="text-primary-glow">Kabadi</span>
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-2xl mx-auto">
            The ultimate platform for professional Kabaddi league management,
            statistics, and fan engagement.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {/* ✅ Explore Teams only if logged in */}
            <Link to={user ? "/teams" : "/login"}>
              <Button size="lg" className="gap-2 shadow-primary">
                <Trophy className="h-5 w-5" />
                Explore Teams
              </Button>
            </Link>

            <Link to="/login">
              <Button
                size="lg"
                variant="outline"
                className="gap-2 bg-white/10 border-white/20 text-white hover:bg-white/20"
              >
                <Users className="h-5 w-5" />
                Join Community
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Overview */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              League Statistics
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Track performance, analyze strategies, and celebrate achievements
              in the world's most exciting contact sport.
            </p>
          </div>

          {/* ✅ Dynamic Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            <StatCard
              title="Active Teams"
              value={teamCount.toString()}
              icon={Shield}
              description="Competing this season"
              variant="primary"
            />
            <StatCard
              title="Total Players"
              value={playerCount.toString()}
              icon={Users}
              description="Professional athletes"
              variant="accent"
            />
            <StatCard title="Matches This Season" value="84" icon={Trophy} description="Ongoing fixtures" variant="success" />
          </div>

          {/* Feature Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="transition-all hover:shadow-elegant">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-primary" />
                  Advanced Analytics
                </CardTitle>
                <CardDescription>
                  Deep dive into player performance, team strategies, and match
                  insights
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Raid success rates</li>
                  <li>• Tackle efficiency</li>
                  <li>• Player ratings</li>
                  <li>• Team strengths & weaknesses</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="transition-all hover:shadow-elegant">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-accent" />
                  Team Management
                </CardTitle>
                <CardDescription>
                  Comprehensive tools for coaches and team administrators
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Player profiles</li>
                  <li>• Performance tracking</li>
                  <li>• Match scheduling</li>
                  <li>• Strategy planning</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="transition-all hover:shadow-elegant">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Award className="h-5 w-5 text-success" />
                  Fan Engagement
                </CardTitle>
                <CardDescription>
                  Stay connected with your favorite teams and players
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Live match updates</li>
                  <li>• Player statistics</li>
                  <li>• Team standings</li>
                  <li>• Championship history</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
