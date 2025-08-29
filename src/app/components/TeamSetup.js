export default function TeamSetup({ team1, setTeam1, team2, setTeam2 }) {
  const handleChange = (team, setTeam, idx, field, value) => {
    const updated = team.map((player, i) =>
      i === idx ? { ...player, [field]: value } : player
    );
    setTeam(updated);
  };

  const handleTeamNameChange = (team, setTeam, value) => {
    const updated = { ...team, name: value };
    setTeam(updated);
  };

  return (
    <main className="team-setup">
      {/* Team 1 */}
      <section className="team-card">
        <h1 className="team-title">Team 1</h1>
        <input
          type="text"
          placeholder="Team Name"
          value={team1.name || ''}
          onChange={(e) => handleTeamNameChange(team1, setTeam1, e.target.value)}
          className="team-name-input"
        />
        
        <section className="player-header">
          <div className="player-row-header">
            <span className="player-number">#</span>
            <span>Name</span>
            <span className="stat-label">AVG</span>
            <span className="stat-label">OBP</span>
            <span className="stat-label">SLG</span>
          </div>
        </section>
        
        <section>
          {team1.players.map((player, idx) => (
            <div className="player-row" key={idx}>
              <span className="player-number">{idx + 1}</span>
              <input
                type="text"
                placeholder="Name"
                value={player.name}
                onChange={(e) => handleChange(team1.players, (players) => setTeam1({ ...team1, players }), idx, "name", e.target.value)}
                className="player-input"
              />
              <input
                type="text"
                placeholder="0.300"
                value={player.avg}
                onChange={(e) => handleChange(team1.players, (players) => setTeam1({ ...team1, players }), idx, "avg", e.target.value)}
                className="player-input"
              />
              <input
                type="text"
                placeholder="0.400"
                value={player.obp}
                onChange={(e) => handleChange(team1.players, (players) => setTeam1({ ...team1, players }), idx, "obp", e.target.value)}
                className="player-input"
              />
              <input
                type="text"
                placeholder="0.500"
                value={player.slg}
                onChange={(e) => handleChange(team1.players, (players) => setTeam1({ ...team1, players }), idx, "slg", e.target.value)}
                className="player-input"
              />
            </div>
          ))}
        </section>
      </section>
      
      {/* Team 2 */}
      <section className="team-card">
        <h1 className="team-title">Team 2</h1>
        <input
          type="text"
          placeholder="Team Name"
          value={team2.name || ''}
          onChange={(e) => handleTeamNameChange(team2, setTeam2, e.target.value)}
          className="team-name-input"
        />
        
        <section className="player-header">
          <div className="player-row-header">
            <span className="player-number">#</span>
            <span>Name</span>
            <span className="stat-label">AVG</span>
            <span className="stat-label">OBP</span>
            <span className="stat-label">SLG</span>
          </div>
        </section>
        
        <section>
          {team2.players.map((player, idx) => (
            <div className="player-row" key={idx}>
              <span className="player-number">{idx + 1}</span>
              <input
                type="text"
                placeholder="Name"
                value={player.name}
                onChange={(e) => handleChange(team2.players, (players) => setTeam2({ ...team2, players }), idx, "name", e.target.value)}
                className="player-input"
              />
              <input
                type="text"
                placeholder="0.300"
                value={player.avg}
                onChange={(e) => handleChange(team2.players, (players) => setTeam2({ ...team2, players }), idx, "avg", e.target.value)}
                className="player-input"
              />
              <input
                type="text"
                placeholder="0.400"
                value={player.obp}
                onChange={(e) => handleChange(team2.players, (players) => setTeam2({ ...team2, players }), idx, "obp", e.target.value)}
                className="player-input"
              />
              <input
                type="text"
                placeholder="0.500"
                value={player.slg}
                onChange={(e) => handleChange(team2.players, (players) => setTeam2({ ...team2, players }), idx, "slg", e.target.value)}
                className="player-input"
              />
            </div>
          ))}
        </section>
      </section>
    </main>
  );
}
