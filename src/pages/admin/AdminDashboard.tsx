import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import StatCard from "@/components/StatCard";
import {
  Shield, Users, Trophy, Target, Plus, Edit,
  TrendingUp, Award, AlertCircle, CheckCircle
} from "lucide-react";
import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Input } from "@/components/ui/input";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { formatDistanceToNow } from "date-fns";

// ----------------- COMPONENT -----------------
const AdminDashboard = () => {
  // ---------------- TEAM STATES ----------------
  const [teams, setTeams] = useState<any[]>([]);
  const [players, setPlayers] = useState<any[]>([]);

  const [name, setName] = useState("");
  const [logoUrl, setLogoUrl] = useState("");
  const [totalMatches, setTotalMatches] = useState(0);
  const [wins, setWins] = useState(0);
  const [losses, setLosses] = useState(0);
  const [draws, setDraws] = useState(0);
  const [totalRaids, setTotalRaids] = useState(0);
  const [successRaids, setSuccessRaids] = useState(0);
  const [unsuccessRaids, setUnsuccessRaids] = useState(0);
  const [allOut, setAllOut] = useState(0);
  const [emptyRaid, setEmptyRaid] = useState(0);
  const [superRaid, setSuperRaid] = useState(0);
  const [totalTackles, setTotalTackles] = useState(0);
  const [successTackles, setSuccessTackles] = useState(0);
  const [unsuccessTackles, setUnsuccessTackles] = useState(0);
  const [tackleSuccessRate, setTackleSuccessRate] = useState(0);
  const [greenCards, setGreenCards] = useState(0);
  const [yellowCards, setYellowCards] = useState(0);
  const [redCards, setRedCards] = useState(0);

  // ---------------- PLAYER STATES ----------------
  const [playerName, setPlayerName] = useState("");
  const [playerPhoto, setPlayerPhoto] = useState("");
  const [playerRole, setPlayerRole] = useState("all-rounder");
  const [playerTeam, setPlayerTeam] = useState("");

  const [playerMatches, setPlayerMatches] = useState(0);
  const [playerRaids, setPlayerRaids] = useState(0);
  const [playerSuccessRaids, setPlayerSuccessRaids] = useState(0);
  const [playerUnsuccessRaids, setPlayerUnsuccessRaids] = useState(0);
  const [playerAllOuts, setPlayerAllOuts] = useState(0);
  const [playerEmptyRaid, setPlayerEmptyRaid] = useState(0);
  const [playerSuperRaids, setPlayerSuperRaids] = useState(0);
  const [playerTackles, setPlayerTackles] = useState(0);
  const [playerSuccessTackles, setPlayerSuccessTackles] = useState(0);
  const [playerUnsuccessTackles, setPlayerUnsuccessTackles] = useState(0);
  const [playerTackleRate, setPlayerTackleRate] = useState(0);
  const [playerGreenCards, setPlayerGreenCards] = useState(0);
  const [playerYellowCards, setPlayerYellowCards] = useState(0);
  const [playerRedCards, setPlayerRedCards] = useState(0);

  // ---------------- EDIT STATES ----------------
  const [editingTeamId, setEditingTeamId] = useState<number | null>(null);
  const [editValues, setEditValues] = useState<any>({});

  // ---------------- FETCH DATA ----------------
  useEffect(() => {
    refreshTeams();
    refreshPlayers();
  }, []);

  const refreshTeams = async () => {
    const { data: teamsData } = await supabase.from("teams").select("*");
    setTeams(teamsData || []);
  };

  const refreshPlayers = async () => {
    const { data: playersData } = await supabase.from("players").select("*, team:teams(name)");
    setPlayers(playersData || []);
  };

  // ---------------- CREATE TEAM ----------------
  const handleCreateTeam = async () => {
    if (!name.trim()) {
      alert("Team name is required!");
      return;
    }
    const { error } = await supabase.from("teams").insert([{
      name,
      logo_url: logoUrl,
      total_matches: totalMatches,
      wins,
      losses,
      draws,
      total_raids: totalRaids,
      success_raids: successRaids,
      unsuccess_raids: unsuccessRaids,
      all_outs: allOut,
      empty_raid: emptyRaid,
      super_raids: superRaid,
      total_tackles: totalTackles,
      success_tackles: successTackles,
      unsuccessful_tackles: unsuccessTackles,
      tackle_success_rate: tackleSuccessRate,
      green_cards: greenCards,
      yellow_cards: yellowCards,
      red_cards: redCards,
    }]);

    if (error) {
      console.error("Error creating team:", error);
      alert("❌ Failed to create team");
    } else {
      alert("✅ Team created successfully!");
      resetTeamForm();
      refreshTeams();
    }
  };

  const resetTeamForm = () => {
    setName(""); setLogoUrl("");
    setTotalMatches(0); setWins(0); setLosses(0); setDraws(0);
    setTotalRaids(0); setSuccessRaids(0); setUnsuccessRaids(0);
    setAllOut(0); setEmptyRaid(0); setSuperRaid(0);
    setTotalTackles(0); setSuccessTackles(0); setUnsuccessTackles(0);
    setTackleSuccessRate(0);
    setGreenCards(0); setYellowCards(0); setRedCards(0);
  };

  // ---------------- CREATE PLAYER ----------------
  const handleCreatePlayer = async () => {
    if (!playerName || !playerTeam) {
      alert("Player name and team required!");
      return;
    }

    const { error } = await supabase.from("players").insert([{
      name: playerName,
      photo_url: playerPhoto,
      role: playerRole,
      team_id: playerTeam,
      total_matches: playerMatches,
      total_raids: playerRaids,
      success_raids: playerSuccessRaids,
      unsuccess_raids: playerUnsuccessRaids,
      all_outs: playerAllOuts,
      empty_raid: playerEmptyRaid,
      super_raids: playerSuperRaids,
      total_tackles: playerTackles,
      success_tackles: playerSuccessTackles,
      unsuccessful_tackles: playerUnsuccessTackles,
      tackle_success_rate: playerTackleRate,
      green_cards: playerGreenCards,
      yellow_cards: playerYellowCards,
      red_cards: playerRedCards,
    }]);

    if (error) {
      console.error("Error creating player:", error);
      alert("❌ Failed to add player");
    } else {
      alert("✅ Player added successfully!");
      resetPlayerForm();
      refreshPlayers();
    }
  };

  const resetPlayerForm = () => {
    setPlayerName(""); setPlayerPhoto(""); setPlayerRole("all-rounder"); setPlayerTeam("");
    setPlayerMatches(0); setPlayerRaids(0); setPlayerSuccessRaids(0); setPlayerUnsuccessRaids(0);
    setPlayerAllOuts(0); setPlayerEmptyRaid(0); setPlayerSuperRaids(0);
    setPlayerTackles(0); setPlayerSuccessTackles(0); setPlayerUnsuccessTackles(0);
    setPlayerTackleRate(0); setPlayerGreenCards(0); setPlayerYellowCards(0); setPlayerRedCards(0);
  };

  // ---------------- UPLOAD HANDLERS ----------------
  const handleUploadLogo = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const filePath = `logos/${Date.now()}-${file.name}`;
    const { error } = await supabase.storage.from("logos").upload(filePath, file);

    if (error) {
      console.error("Upload failed:", error.message);
      alert("❌ Upload failed!");
      return;
    }

    const { data } = supabase.storage.from("logos").getPublicUrl(filePath);
    setLogoUrl(data.publicUrl);
  };


  const handleUploadPlayerPhoto = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const filePath = `players/${Date.now()}-${file.name}`;
    // Use same "logos" bucket here also
    const { error } = await supabase.storage.from("logos").upload(filePath, file);

    if (error) {
      console.error("Upload failed:", error.message);
      alert("❌ Upload failed!");
      return;
    }

    const { data } = supabase.storage.from("logos").getPublicUrl(filePath);
    setPlayerPhoto(data.publicUrl);
  };


  // ---------------- INLINE EDIT ----------------
  const startEditing = (team: any) => {
    setEditingTeamId(team.id);
    setEditValues({ ...team });
  };

  const handleSaveTeam = async (teamId: number) => {
    const { error } = await supabase
      .from("teams")
      .update(editValues)
      .eq("id", teamId);

    if (error) {
      alert("❌ Failed to update team");
      console.error(error);
    } else {
      alert("✅ Team updated successfully!");
      setEditingTeamId(null);
      refreshTeams();
    }
  };
  const handleDeleteTeam = async (teamId: number) => {
    if (!confirm("Are you sure you want to delete this team?")) return;

    const { error } = await supabase.from("teams").delete().eq("id", teamId);

    if (error) {
      alert("❌ Failed to delete team");
      console.error(error);
    } else {
      alert("✅ Team deleted successfully!");
      refreshTeams();
    }
  };

  // ---------------- UI ----------------
  return (
    <div className="min-h-screen bg-muted/30">
      {/* HEADER */}
      <div className="bg-gradient-primary text-primary-foreground p-6">
        <div className="container mx-auto">
          <h1 className="text-3xl font-bold flex items-center gap-2">
            <Shield className="h-8 w-8" /> Admin Dashboard
          </h1>
          <p className="text-primary-foreground/80 mt-2">
            ProKabaddi League Management System
          </p>
        </div>
      </div>

      <div className="container mx-auto p-6">
        {/* QUICK STATS */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard title="Total Teams" value={teams.length.toString()} icon={Shield} description="Active in league" variant="primary" />
          <StatCard title="Total Players" value={players.length.toString()} icon={Users} description="Registered athletes" variant="accent" />
          <StatCard title="Matches This Season" value="84" icon={Target} description="Completed matches" variant="success" />
          <StatCard title="Active Championships" value="3" icon={Trophy} description="Running tournaments" variant="warning" />
        </div>


        {/* Quick Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Create Team */}
          <Card className="shadow-elegant">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Plus className="h-5 w-5 text-primary" /> Quick Actions
              </CardTitle>
              <CardDescription>Common administrative tasks</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <Dialog>
                <DialogTrigger asChild>
                  <Button className="w-full justify-start gap-2">
                    <Plus className="h-4 w-4" /> Create New Team
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-h-[80vh] overflow-y-auto">
                  <DialogHeader><DialogTitle>Create a New Team</DialogTitle></DialogHeader>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Team Name</Label>
                      <Input value={name} onChange={e => setName(e.target.value)} />
                    </div>
                    <div className="space-y-2">
                      <Label>Team Logo</Label>
                      <Input type="file" accept="image/*" onChange={handleUploadLogo} />
                      {logoUrl && <img src={logoUrl} alt="logo preview" className="w-16 h-16 mt-2" />}
                    </div>
                    {/* Stats fields */}
                    <div className="space-y-2">
                      <Label>Total Matches</Label>
                      <Input type="number" value={totalMatches} onChange={e => setTotalMatches(+e.target.value)} />
                    </div>
                    <div className="space-y-2">
                      <Label>Wins</Label>
                      <Input type="number" value={wins} onChange={e => setWins(+e.target.value)} />
                    </div>
                    <div className="space-y-2">
                      <Label>Losses</Label>
                      <Input type="number" value={losses} onChange={e => setLosses(+e.target.value)} />
                    </div>
                    <div className="space-y-2">
                      <Label>Draws</Label>
                      <Input type="number" value={draws} onChange={e => setDraws(+e.target.value)} />
                    </div>
                    <div className="space-y-2">
                      <Label>Total Raids</Label>
                      <Input type="number" value={totalRaids} onChange={e => setTotalRaids(+e.target.value)} />
                    </div>
                    <div className="space-y-2">
                      <Label>Successful Raids</Label>
                      <Input type="number" value={successRaids} onChange={e => setSuccessRaids(+e.target.value)} />
                    </div>
                    <div className="space-y-2">
                      <Label>Unsuccessful Raids</Label>
                      <Input type="number" value={unsuccessRaids} onChange={e => setUnsuccessRaids(+e.target.value)} />
                    </div>
                    <div className="space-y-2">
                      <Label>All Outs</Label>
                      <Input type="number" value={allOut} onChange={e => setAllOut(+e.target.value)} />
                    </div>
                    <div className="space-y-2">
                      <Label>Empty Raids</Label>
                      <Input type="number" value={emptyRaid} onChange={e => setEmptyRaid(+e.target.value)} />
                    </div>
                    <div className="space-y-2">
                      <Label>Super Raids</Label>
                      <Input type="number" value={superRaid} onChange={e => setSuperRaid(+e.target.value)} />
                    </div>
                    <div className="space-y-2">
                      <Label>Total Tackles</Label>
                      <Input type="number" value={totalTackles} onChange={e => setTotalTackles(+e.target.value)} />
                    </div>
                    <div className="space-y-2">
                      <Label>Successful Tackles</Label>
                      <Input type="number" value={successTackles} onChange={e => setSuccessTackles(+e.target.value)} />
                    </div>
                    <div className="space-y-2">
                      <Label>Unsuccessful Tackles</Label>
                      <Input type="number" value={unsuccessTackles} onChange={e => setUnsuccessTackles(+e.target.value)} />
                    </div>
                    <div className="space-y-2">
                      <Label>Tackle Success Rate</Label>
                      <Input type="number" value={tackleSuccessRate} onChange={e => setTackleSuccessRate(+e.target.value)} />
                    </div>
                    <div className="space-y-2">
                      <Label>Green Cards</Label>
                      <Input type="number" value={greenCards} onChange={e => setGreenCards(+e.target.value)} />
                    </div>
                    <div className="space-y-2">
                      <Label>Yellow Cards</Label>
                      <Input type="number" value={yellowCards} onChange={e => setYellowCards(+e.target.value)} />
                    </div>
                    <div className="space-y-2">
                      <Label>Red Cards</Label>
                      <Input type="number" value={redCards} onChange={e => setRedCards(+e.target.value)} />
                    </div>
                  </div>
                  <Button onClick={handleCreateTeam} className="w-full mt-4">Save Team</Button>
                </DialogContent>
              </Dialog>

              {/* MANAGE TEAMS MODAL */}
              {/* MANAGE TEAMS MODAL */}
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="outline" className="w-full justify-start gap-2">
                    <Edit className="h-4 w-4" /> Manage Teams
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-h-[80vh] overflow-y-auto w-full max-w-4xl">
                  <DialogHeader><DialogTitle>Manage Teams</DialogTitle></DialogHeader>
                  <div className="overflow-x-auto">
                    <table className="w-full border">
                      <thead className="bg-muted">
                        <tr>
                          <th className="p-2 text-left">Logo</th>
                          <th className="p-2 text-left">Name</th>
                          <th className="p-2 text-left">Matches</th>
                          <th className="p-2 text-left">Wins</th>
                          <th className="p-2 text-left">Losses</th>
                          <th className="p-2 text-left">Draws</th>
                          <th className="p-2 text-left">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {teams.map((team) => (
                          <tr key={team.id} className="border-b">
                            <td className="p-2">
                              <img src={team.logo_url} alt="logo" className="w-10 h-10 rounded-full" />
                            </td>
                            <td className="p-2">
                              {editingTeamId === team.id ? (
                                <Input
                                  value={editValues.name}
                                  onChange={(e) => setEditValues({ ...editValues, name: e.target.value })}
                                />
                              ) : team.name}
                            </td>
                            <td className="p-2">{editingTeamId === team.id ? (
                              <Input
                                type="number"
                                value={editValues.total_matches}
                                onChange={(e) => setEditValues({ ...editValues, total_matches: +e.target.value })}
                              />
                            ) : team.total_matches}</td>
                            <td className="p-2">{editingTeamId === team.id ? (
                              <Input
                                type="number"
                                value={editValues.wins}
                                onChange={(e) => setEditValues({ ...editValues, wins: +e.target.value })}
                              />
                            ) : team.wins}</td>
                            <td className="p-2">{editingTeamId === team.id ? (
                              <Input
                                type="number"
                                value={editValues.losses}
                                onChange={(e) => setEditValues({ ...editValues, losses: +e.target.value })}
                              />
                            ) : team.losses}</td>
                            <td className="p-2">{editingTeamId === team.id ? (
                              <Input
                                type="number"
                                value={editValues.draws}
                                onChange={(e) => setEditValues({ ...editValues, draws: +e.target.value })}
                              />
                            ) : team.draws}</td>
                            <td className="p-2 flex gap-2">
                              {editingTeamId === team.id ? (
                                <>
                                  <Button size="sm" onClick={() => handleSaveTeam(team.id)}>Save</Button>
                                  <Button size="sm" variant="outline" onClick={() => setEditingTeamId(null)}>Cancel</Button>
                                </>
                              ) : (
                                <>
                                  <Button size="sm" variant="secondary" onClick={() => startEditing(team)}>Edit</Button>
                                  <Button size="sm" variant="destructive" onClick={() => handleDeleteTeam(team.id)}>Delete</Button>
                                </>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </DialogContent>
              </Dialog>


              {/* Manage Players Modal */}
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="secondary" className="w-full justify-start gap-2">
                    <Users className="h-4 w-4" /> Create player
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-h-[80vh] overflow-y-auto w-full max-w-3xl">
                  <DialogHeader><DialogTitle>Manage Players</DialogTitle></DialogHeader>
                  {/* Add new player form */}
                  <h3 className="font-semibold mb-2">Add New Player</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label>Name</Label>
                      <Input value={playerName} onChange={e => setPlayerName(e.target.value)} />
                    </div>
                    <div>
                      <Label>Player Photo</Label>
                      <Input type="file" accept="image/*" onChange={handleUploadPlayerPhoto} />
                      {playerPhoto && <img src={playerPhoto} alt="player preview" className="w-16 h-16 mt-2 rounded-full border" />}
                    </div>

                    <div>
                      <Label>Role</Label>
                      <select
                        className="border p-2 rounded w-full"
                        value={playerRole}
                        onChange={e => setPlayerRole(e.target.value)}
                      >
                        <option value="raider">Raider</option>
                        <option value="defender">Defender</option>
                        <option value="all-rounder">All-Rounder</option>
                      </select>
                    </div>
                    <div>
                      <Label>Team</Label>
                      <select
                        className="border p-2 rounded w-full"
                        value={playerTeam}
                        onChange={e => setPlayerTeam(e.target.value)}
                      >
                        <option value="">-- Select Team --</option>
                        {teams.map(t => (
                          <option key={t.id} value={t.id}>{t.name}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Existing players list */}
                  <div className="mb-6">
                    <h3 className="font-semibold mb-2">All Players</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                      <div><Label>Total Matches</Label><Input type="number" value={playerMatches} onChange={e => setPlayerMatches(+e.target.value)} /></div>
                      <div><Label>Total Raids</Label><Input type="number" value={playerRaids} onChange={e => setPlayerRaids(+e.target.value)} /></div>
                      <div><Label>Successful Raids</Label><Input type="number" value={playerSuccessRaids} onChange={e => setPlayerSuccessRaids(+e.target.value)} /></div>
                      <div><Label>Unsuccessful Raids</Label><Input type="number" value={playerUnsuccessRaids} onChange={e => setPlayerUnsuccessRaids(+e.target.value)} /></div>
                      <div><Label>All Outs</Label><Input type="number" value={playerAllOuts} onChange={e => setPlayerAllOuts(+e.target.value)} /></div>
                      <div><Label>Empty Raids</Label><Input type="number" value={playerEmptyRaid} onChange={e => setPlayerEmptyRaid(+e.target.value)} /></div>
                      <div><Label>Super Raids</Label><Input type="number" value={playerSuperRaids} onChange={e => setPlayerSuperRaids(+e.target.value)} /></div>
                      <div><Label>Total Tackles</Label><Input type="number" value={playerTackles} onChange={e => setPlayerTackles(+e.target.value)} /></div>
                      <div><Label>Successful Tackles</Label><Input type="number" value={playerSuccessTackles} onChange={e => setPlayerSuccessTackles(+e.target.value)} /></div>
                      <div><Label>Unsuccessful Tackles</Label><Input type="number" value={playerUnsuccessTackles} onChange={e => setPlayerUnsuccessTackles(+e.target.value)} /></div>
                      <div><Label>Tackle Success Rate</Label><Input type="number" value={playerTackleRate} onChange={e => setPlayerTackleRate(+e.target.value)} /></div>
                      <div><Label>Green Cards</Label><Input type="number" value={playerGreenCards} onChange={e => setPlayerGreenCards(+e.target.value)} /></div>
                      <div><Label>Yellow Cards</Label><Input type="number" value={playerYellowCards} onChange={e => setPlayerYellowCards(+e.target.value)} /></div>
                      <div><Label>Red Cards</Label><Input type="number" value={playerRedCards} onChange={e => setPlayerRedCards(+e.target.value)} /></div>
                    </div>

                  </div>


                  <Button onClick={handleCreatePlayer} className="w-full mt-4">Save Player</Button>
                </DialogContent>
              </Dialog>


              {/* 👉 Separate View All Players Button (outside the dialog) */}
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="outline" className="w-full justify-start gap-2 mt-2">
                    View All Players
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-h-[80vh] overflow-y-auto w-full max-w-4xl">
                  <DialogHeader><DialogTitle>All Players</DialogTitle></DialogHeader>

                  <div className="overflow-x-auto mt-4 border rounded-lg">
                    <table className="w-full border-collapse">
                      <thead className="bg-muted">
                        <tr>
                          <th className="p-2 text-left">Photo</th>
                          <th className="p-2 text-left">Name</th>
                          <th className="p-2 text-left">Role</th>
                          <th className="p-2 text-left">Team</th>
                          <th className="p-2 text-left">Matches</th>
                          <th className="p-2 text-left">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {players.map((player) => (
                          <tr key={player.id} className="border-b">
                            <td className="p-2">
                              <img src={player.photo_url} alt="player" className="w-10 h-10 rounded-full" />
                            </td>
                            <td className="p-2">{player.name}</td>
                            <td className="p-2 capitalize">{player.role}</td>
                            <td className="p-2">{player.team?.name || "-"}</td>
                            <td className="p-2">{player.total_matches}</td>
                            <td className="p-2 flex gap-2">
                              <Button
                                size="sm"
                                variant="destructive"
                                onClick={async () => {
                                  if (confirm("Are you sure to delete this player?")) {
                                    const { error } = await supabase.from("players").delete().eq("id", player.id);
                                    if (error) {
                                      alert("❌ Failed to delete player");
                                    } else {
                                      alert("✅ Player deleted successfully");
                                      refreshPlayers();
                                    }
                                  }
                                }}
                              >
                                Delete
                              </Button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </DialogContent>
              </Dialog>
            </CardContent>
          </Card>

          {/* League Analytics */}
          <Card className="shadow-elegant">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-success" /> League Analytics
              </CardTitle>
              <CardDescription>Performance insights and statistics</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Average Match Duration</span>
                <span className="font-semibold">42 minutes</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Total Raids</span>
                <span className="font-semibold">2,847</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Success Rate</span>
                <span className="font-semibold text-success">68.5%</span>
              </div>
              <Button variant="outline" className="w-full gap-2">
                <Award className="h-4 w-4" /> View Detailed Analytics
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Recent Activities */}
        {/* Recent Activities */}
        <Card className="shadow-elegant">
          <CardHeader>
            <CardTitle>Recent Activities</CardTitle>
            <CardDescription>Latest updates and changes in the league</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {/* Last Team Added */}
              {teams.length > 0 && (
                <div className="flex items-start gap-3 p-3 rounded-lg bg-success/5 border border-success/20">
                  <CheckCircle className="h-5 w-5 text-success mt-0.5" />
                  <div>
                    <p className="font-medium">New Team Added</p>
                    <p className="text-sm text-muted-foreground">
                      {teams[teams.length - 1].name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {formatDistanceToNow(new Date(teams[teams.length - 1].created_at), { addSuffix: true })}
                    </p>
                  </div>
                </div>
              )}

              {/* Last Player Added */}
              {players.length > 0 && (
                <div className="flex items-start gap-3 p-3 rounded-lg bg-primary/5 border border-primary/20">
                  <Plus className="h-5 w-5 text-primary mt-0.5" />
                  <div>
                    <p className="font-medium">New Player Added</p>
                    <p className="text-sm text-muted-foreground">
                      {players[players.length - 1].name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {formatDistanceToNow(new Date(players[players.length - 1].created_at), { addSuffix: true })}
                    </p>
                  </div>
                </div>
              )}
            </div>

          </CardContent>
        </Card>


      </div>
    </div>
  );
};

export default AdminDashboard;
