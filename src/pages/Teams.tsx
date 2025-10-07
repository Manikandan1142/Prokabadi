import { useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import StatCard from "@/components/StatCard";
import {
  Shield, Trophy, Users, Target, TrendingUp,
  Star, Award, ArrowRight, Loader2
} from "lucide-react";
import { Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

interface Team {
  id: string;
  name: string;
  logo_url: string | null;
  wins: number;
  losses: number;
  draws: number;
  total_matches: number;
  success_raids: number;
  total_raids: number;
  success_tackles: number;
  total_tackles: number;
}

const Teams = () => {
  const [teams, setTeams] = useState<Team[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    fetchTeams();
  }, []);

  const fetchTeams = async () => {
    try {
      const { data, error } = await supabase
        .from('teams')
        .select('*')
        .order('wins', { ascending: false });

      if (error) throw error;

      setTeams(data || []);
    } catch (error: any) {
      toast({
        title: "Error loading teams",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };
  const calculateWinRate = (wins: number, totalMatches: number) => {
    return totalMatches > 0 ? ((wins / totalMatches) * 100).toFixed(1) : "0.0";
  };

  const calculateSuccessRate = (success: number, total: number) => {
    return total > 0 ? ((success / total) * 100).toFixed(1) : "0.0";
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Teams Header */}
      <div className="bg-gradient-hero text-white p-8">
        <div className="container mx-auto">
          <h1 className="text-4xl font-bold flex items-center gap-3 mb-4">
            <Shield className="h-10 w-10" />
            ProKabadi Teams
          </h1>
          <p className="text-white/90 text-lg max-w-2xl">
            Discover the fierce competitors, analyze their strategies,
            and follow their journey to championship glory.
          </p>
        </div>
      </div>

      <div className="container mx-auto p-6">
        {loading ? (
          <div className="flex items-center justify-center min-h-[400px]">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : (
          <>
            {/* League Overview Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              <StatCard
                title="Active Teams"
                value={teams.length}
                icon={Shield}
                description="Competing this season"
                variant="primary"
              />
              <StatCard
                title="Total Matches"
                value={teams.reduce((sum, team) => sum + team.total_matches, 0)}
                icon={Target}
                description="Across all teams"
                variant="accent"
              />
              <StatCard
                title="Average Win Rate"
                value={teams.length > 0
                  ? `${(teams.reduce((sum, team) => sum + (team.total_matches > 0 ? (team.wins / team.total_matches) * 100 : 0), 0) / teams.length).toFixed(1)}%`
                  : "0%"
                }
                icon={TrendingUp}
                description="League average"
                variant="success"
              />
              <StatCard
                title="Championships"
                value="3"
                icon={Trophy}
                description="Season completed"
                variant="warning"
              />
            </div>

            {/* Teams Grid */}
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold">Team Standings</h2>
                <Badge variant="outline" className="text-sm">
                  Season 2024
                </Badge>
              </div>

              {teams.length === 0 ? (
                <Card className="shadow-elegant">
                  <CardContent className="flex items-center justify-center py-12">
                    <div className="text-center">
                      <Shield className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                      <h3 className="text-lg font-semibold text-muted-foreground">No teams found</h3>
                      <p className="text-sm text-muted-foreground mt-2">
                        Teams will appear here once they are added to the league.
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ) : (
                <div className="grid gap-6">
                  {teams.map((team, index) => (
                    <Card key={team.id} className="shadow-elegant hover:shadow-primary transition-all">
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 flex items-center justify-center">
                              {team.logo_url ? (
                                <img
                                  src={team.logo_url}
                                  alt={team.name}
                                  className="w-12 h-12 object-contain rounded-full border"
                                />
                              ) : (
                                <span className="text-4xl">🏆</span>
                              )}
                            </div>

                            <div>
                              <CardTitle className="text-xl">{team.name}</CardTitle>
                              <CardDescription>
                                Rank #{index + 1} • {team.total_matches} matches played
                              </CardDescription>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-2xl font-bold text-primary">
                              {calculateWinRate(team.wins, team.total_matches)}%
                            </div>
                            <div className="text-sm text-muted-foreground">Win Rate</div>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-4">
                          <div className="text-center">
                            <div className="text-lg font-semibold text-success">{team.wins}</div>
                            <div className="text-sm text-muted-foreground">Wins</div>
                          </div>
                          <div className="text-center">
                            <div className="text-lg font-semibold text-destructive">{team.losses}</div>
                            <div className="text-sm text-muted-foreground">Losses</div>
                          </div>
                          <div className="text-center">
                            <div className="text-lg font-semibold text-warning">{team.draws}</div>
                            <div className="text-sm text-muted-foreground">Draws</div>
                          </div>
                          <div className="text-center">
                            <div className="text-lg font-semibold text-accent">
                              {calculateSuccessRate(team.success_raids, team.total_raids)}%
                            </div>
                            <div className="text-sm text-muted-foreground">Raid Success</div>
                          </div>
                          <div className="text-center">
                            <div className="text-lg font-semibold text-primary">
                              {calculateSuccessRate(team.success_tackles, team.total_tackles)}%
                            </div>
                            <div className="text-sm text-muted-foreground">Tackle Success</div>
                          </div>
                        </div>

                        <div className="flex justify-between items-center">
                          <div className="flex gap-2">
                            {index === 0 && (
                              <Badge className="gap-1">
                                <Trophy className="h-3 w-3" />
                                League Leader
                              </Badge>
                            )}
                            {team.wins >= 7 && (
                              <Badge variant="secondary" className="gap-1">
                                <Star className="h-3 w-3" />
                                Top Performer
                              </Badge>
                            )}
                          </div>
                          <Link to={`/teams/${team.id}`}>
                            <Button className="gap-2">
                              View Details
                              <ArrowRight className="h-4 w-4" />
                            </Button>
                          </Link>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Teams;