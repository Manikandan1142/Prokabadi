import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import StatCard from "@/components/StatCard";
import {
  Shield, Trophy, Users, Target, TrendingUp,
  Star, Award, ArrowLeft, Crown, Zap, AlertTriangle, Loader2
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
  total_raids: number;
  success_raids: number;
  total_tackles: number;
  success_tackles: number;
  super_raids: number;
  super_tackles: number;
  all_outs: number;
  green_cards: number;
  yellow_cards: number;
  red_cards: number;
}

interface Player {
  id: string;
  name: string;
  role: string;
  total_raids: number;
  success_raids: number;
  total_tackles: number;
  success_tackles: number;
  super_raids: number;
  tackle_success_rate: number;
}

const TeamDetail = () => {
  const { teamId } = useParams();
  const [team, setTeam] = useState<Team | null>(null);
  const [players, setPlayers] = useState<Player[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    if (teamId) {
      fetchTeamData();
    }
  }, [teamId]);

  const fetchTeamData = async () => {
    try {
      // Fetch team data
      const { data: teamData, error: teamError } = await supabase
        .from('teams')
        .select('*')
        .eq('id', teamId)
        .single();

      if (teamError) throw teamError;

      // Fetch players data
      const { data: playersData, error: playersError } = await supabase
        .from('players')
        .select('*')
        .eq('team_id', teamId)
        .order('success_raids', { ascending: false });

      if (playersError) throw playersError;

      setTeam(teamData);
      setPlayers(playersData || []);
    } catch (error: any) {
      toast({
        title: "Error loading team data",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const calculateSuccessRate = (success: number, total: number) => {
    return total > 0 ? ((success / total) * 100).toFixed(1) : "0.0";
  };

  const getRoleBadge = (role: string) => {
    switch (role) {
      case "raider": return "destructive";
      case "defender": return "default";
      case "all-rounder": return "secondary";
      default: return "outline";
    }
  };

  const calculatePlayerRating = (player: Player) => {
    const raidSuccessRate = player.total_raids > 0 ? (player.success_raids / player.total_raids) * 100 : 0;
    const tackleSuccessRate = player.total_tackles > 0 ? (player.success_tackles / player.total_tackles) * 100 : 0;
    const superBonus = (player.super_raids || 0) * 5;

    return ((raidSuccessRate * 0.5 + tackleSuccessRate * 0.4 + superBonus) / 10).toFixed(1);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!team) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="shadow-elegant">
          <CardContent className="flex items-center justify-center py-12">
            <div className="text-center">
              <Shield className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-muted-foreground">Team not found</h3>
              <p className="text-sm text-muted-foreground mt-2">
                The requested team could not be found.
              </p>
              <Link to="/teams" className="mt-4 inline-block">
                <Button variant="outline">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Teams
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Team Header */}
      <div className="bg-gradient-hero text-white p-8">
        <div className="container mx-auto">
          <div className="flex items-center gap-4 mb-6">
            <Link to="/teams">
              <Button variant="secondary" size="sm" className="gap-2">
                <ArrowLeft className="h-4 w-4" />
                Back to Teams
              </Button>
            </Link>
          </div>

          <div className="flex items-center gap-6">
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
              <h1 className="text-4xl font-bold mb-2">{team.name}</h1>
              <div className="flex items-center gap-4 text-white/90">
                <span className="flex items-center gap-1">
                  <Trophy className="h-4 w-4" />
                  Pro Team
                </span>
                <span>•</span>
                <span>{team.total_matches} Matches</span>
                <span>•</span>
                <span className="text-success-foreground">
                  {calculateSuccessRate(team.wins, team.total_matches)}% Win Rate
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto p-6">
        {/* Team Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            title="Total Matches"
            value={team.total_matches}
            icon={Target}
            description={`${team.wins}W • ${team.losses}L • ${team.draws}D`}
            variant="primary"
          />
          <StatCard
            title="Raid Success"
            value={`${calculateSuccessRate(team.success_raids, team.total_raids)}%`}
            icon={Zap}
            description={`${team.success_raids}/${team.total_raids} raids`}
            variant="accent"
          />
          <StatCard
            title="Tackle Success"
            value={`${calculateSuccessRate(team.success_tackles, team.total_tackles)}%`}
            icon={Shield}
            description={`${team.success_tackles}/${team.total_tackles} tackles`}
            variant="success"
          />
          <StatCard
            title="Super Plays"
            value={team.super_raids + team.super_tackles}
            icon={Star}
            description={`${team.super_raids} raids • ${team.super_tackles} tackles`}
            variant="warning"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Team Analysis */}
          <div className="lg:col-span-2 space-y-6">
            {/* Performance Analysis */}
            <Card className="shadow-elegant">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-success" />
                  Performance Analysis
                </CardTitle>
                <CardDescription>
                  Team strengths and areas for improvement
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <h4 className="font-semibold text-success flex items-center gap-2">
                      <Crown className="h-4 w-4" />
                      Team Strengths
                    </h4>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-center gap-2">
                        <Star className="h-3 w-3 text-success" />
                        Raid success rate: {calculateSuccessRate(team.success_raids, team.total_raids)}%
                      </li>
                      <li className="flex items-center gap-2">
                        <Star className="h-3 w-3 text-success" />
                        Tackle success rate: {calculateSuccessRate(team.success_tackles, team.total_tackles)}%
                      </li>
                      <li className="flex items-center gap-2">
                        <Star className="h-3 w-3 text-success" />
                        Win rate: {calculateSuccessRate(team.wins, team.total_matches)}%
                      </li>
                    </ul>
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-semibold text-warning flex items-center gap-2">
                      <AlertTriangle className="h-4 w-4" />
                      Areas to Improve
                    </h4>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-center gap-2">
                        <AlertTriangle className="h-3 w-3 text-warning" />
                        Card penalties: {team.yellow_cards + team.red_cards} total
                      </li>
                      <li className="flex items-center gap-2">
                        <AlertTriangle className="h-3 w-3 text-warning" />
                        All-outs: {team.all_outs} suffered
                      </li>
                      <li className="flex items-center gap-2">
                        <AlertTriangle className="h-3 w-3 text-warning" />
                        Super plays: {team.super_raids + team.super_tackles} achieved
                      </li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Player Roster */}
            <Card className="shadow-elegant">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-primary" />
                  Player Roster ({players.length} players)
                </CardTitle>
                <CardDescription>
                  Team players and their performance statistics
                </CardDescription>
              </CardHeader>
              <CardContent>
                {players.length === 0 ? (
                  <div className="text-center py-8">
                    <Users className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-muted-foreground">No players found</h3>
                    <p className="text-sm text-muted-foreground mt-2">
                      Players will appear here once they are added to the team.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {players.map((player) => (
                      <div key={player.id} className="p-4 rounded-lg border bg-card hover:bg-muted/30 transition-colors">
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center gap-3">
                            {player.photo_url ? (
                              <img
                                src={player.photo_url}
                                alt={player.name}
                                className="w-10 h-10 rounded-full object-cover border"
                              />
                            ) : (
                              <div className="w-10 h-10 bg-gradient-primary rounded-full flex items-center justify-center text-primary-foreground font-bold">
                                {player.name.split(" ").map((n) => n[0]).join("")}
                              </div>
                            )}
                            <div>
                              <h4 className="font-semibold">{player.name}</h4>
                              <Badge variant={getRoleBadge(player.role)} className="text-xs">
                                {player.role.charAt(0).toUpperCase() + player.role.slice(1)}
                              </Badge>
                            </div>
                          </div>

                          <div className="text-right">
                            <div className="text-lg font-bold text-primary">{calculatePlayerRating(player)}</div>
                            <div className="text-xs text-muted-foreground">Rating</div>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
                          {player.role !== "defender" && (
                            <>
                              <div className="text-center">
                                <div className="font-semibold">{player.success_raids || 0}</div>
                                <div className="text-muted-foreground">Raids</div>
                              </div>
                              <div className="text-center">
                                <div className="font-semibold">
                                  {player.total_raids ? calculateSuccessRate(player.success_raids || 0, player.total_raids) : "0"}%
                                </div>
                                <div className="text-muted-foreground">Success</div>
                              </div>
                            </>
                          )}
                          {player.role !== "raider" && (
                            <>
                              <div className="text-center">
                                <div className="font-semibold">{player.success_tackles || 0}</div>
                                <div className="text-muted-foreground">Tackles</div>
                              </div>
                              <div className="text-center">
                                <div className="font-semibold">
                                  {player.total_tackles ? calculateSuccessRate(player.success_tackles || 0, player.total_tackles) : "0"}%
                                </div>
                                <div className="text-muted-foreground">Success</div>
                              </div>
                            </>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Team Stats Sidebar */}
          <div className="space-y-6">
            <Card className="shadow-elegant">
              <CardHeader>
                <CardTitle className="text-lg">Match Record</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Wins</span>
                  <span className="font-semibold text-success">{team.wins}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Losses</span>
                  <span className="font-semibold text-destructive">{team.losses}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Draws</span>
                  <span className="font-semibold text-warning">{team.draws}</span>
                </div>
                <Separator />
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Win Rate</span>
                  <span className="font-bold text-primary">
                    {calculateSuccessRate(team.wins, team.total_matches)}%
                  </span>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-elegant">
              <CardHeader>
                <CardTitle className="text-lg">Discipline Record</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Green Cards</span>
                  <span className="font-semibold text-success">{team.green_cards}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Yellow Cards</span>
                  <span className="font-semibold text-warning">{team.yellow_cards}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Red Cards</span>
                  <span className="font-semibold text-destructive">{team.red_cards}</span>
                </div>
                <Separator />
                <div className="flex justify-between">
                  <span className="text-muted-foreground">All Outs</span>
                  <span className="font-semibold">{team.all_outs}</span>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-elegant">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Award className="h-4 w-4 text-warning" />
                  Achievements
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {Number(team.wins) > 8 && (
                  <Badge className="w-full justify-center gap-2">
                    <Trophy className="h-3 w-3" />
                    League Leader
                  </Badge>
                )}
                {calculateSuccessRate(team.success_raids, team.total_raids) > 60 && (
                  <Badge variant="secondary" className="w-full justify-center gap-2">
                    <Star className="h-3 w-3" />
                    Best Offense
                  </Badge>
                )}
                {team.wins >= 5 && (
                  <Badge variant="outline" className="w-full justify-center gap-2">
                    <Target className="h-3 w-3" />
                    Strong Performance
                  </Badge>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeamDetail;