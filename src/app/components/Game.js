import { useState, useEffect } from 'react';

export default function Game({ team1, team2, onGameOver, onRestart }) {
  const [gameState, setGameState] = useState({
    inning: 1,
    topOfInning: true,
    outs: 0,
    bases: [null, null, null], // [first, second, third]
    score: [0, 0], // [team1, team2]
    currentBatter: 0,
    currentTeam: 0, // 0 = team1, 1 = team2
    gameOver: false,
    playByPlay: [],
    playerStats: {
      team1: team1.players.map(() => ({ atBats: 0, hits: 0, runs: 0, rbi: 0, walks: 0 })),
      team2: team2.players.map(() => ({ atBats: 0, hits: 0, runs: 0, rbi: 0, walks: 0 }))
    }
  });

  const [previousBatter, setPreviousBatter] = useState(-1); // for preserving state of last inning

  const resetGame = () => {
    setGameState({
      inning: 1,
      topOfInning: true,
      outs: 0,
      bases: [null, null, null],
      score: [0, 0],
      currentBatter: 0,
      currentTeam: 0,
      gameOver: false,
      playByPlay: [],
      playerStats: {
        team1: team1.players.map(() => ({ atBats: 0, hits: 0, runs: 0, rbi: 0, walks: 0 })),
        team2: team2.players.map(() => ({ atBats: 0, hits: 0, runs: 0, rbi: 0, walks: 0 }))
      }
    });
  };

  const simulateNextPlay = () => {
    const currentTeam = gameState.currentTeam === 0 ? team1 : team2;
    const batter = currentTeam.players[gameState.currentBatter];
    
    // Convert string stats to numbers
    const avg = parseFloat(batter.avg) || 0.300;
    const obp = parseFloat(batter.obp) || 0.400;
    const slg = parseFloat(batter.slg) || 0.500;
    
    const random = Math.random();
    let result = '';
    let basesAdvanced = 0;
    let runsScored = 0;
    let rbi = 0;
    
    // Calculate walk probability (OBP - AVG)
    const walkProbability = Math.max(0, obp - avg);
    
    if (random < walkProbability) {
      // Walk
      result = `${batter.name} walks`;
      basesAdvanced = 1;
      
      // Update player stats
      const newPlayerStats = { ...gameState.playerStats };
      const teamKey = gameState.currentTeam === 0 ? 'team1' : 'team2';
      newPlayerStats[teamKey][gameState.currentBatter].walks++;
      
      setGameState(prev => ({
        ...prev,
        playerStats: newPlayerStats
      }));
    } else if (random < obp) {
      // Hit - calculate based on SLG/AVG ratio
      const expectedBasesPerHit = slg / avg;
      
      // Determine hit type based on expected bases
      if (expectedBasesPerHit < 1.5) {
        // Mostly singles
        if (random < 0.7) {
          result = `${batter.name} singles`;
          basesAdvanced = 1;
        } else {
          result = `${batter.name} doubles`;
          basesAdvanced = 2;
        }
      } else if (expectedBasesPerHit < 2.5) {
        // Mix of singles, doubles, and triples
        if (random < 0.5) {
          result = `${batter.name} singles`;
          basesAdvanced = 1;
        } else if (random < 0.8) {
          result = `${batter.name} doubles`;
          basesAdvanced = 2;
        } else {
          result = `${batter.name} triples`;
          basesAdvanced = 3;
        }
      } else {
        // Power hitter - more extra base hits
        if (random < 0.3) {
          result = `${batter.name} singles`;
          basesAdvanced = 1;
        } else if (random < 0.6) {
          result = `${batter.name} doubles`;
          basesAdvanced = 2;
        } else if (random < 0.85) {
          result = `${batter.name} triples`;
          basesAdvanced = 3;
        } else {
          result = `${batter.name} HOMERUN!`;
          basesAdvanced = 4;
        }
      }
      
    } else {
      // Out
      result = `${batter.name} is out`;
      basesAdvanced = 0;
    }
    
    // Process the play result
    processPlayResult(result, basesAdvanced, runsScored);
  };

  const processPlayResult = (result, basesAdvanced, runsScored) => {
    const currentTeam = gameState.currentTeam === 0 ? team1 : team2;
    const batter = currentTeam.players[gameState.currentBatter];
    
    // Update player stats
    const newPlayerStats = { ...gameState.playerStats };
    const teamKey = gameState.currentTeam === 0 ? 'team1' : 'team2';
    
    if (basesAdvanced > 0) {
      newPlayerStats[teamKey][gameState.currentBatter].atBats++;
      if (basesAdvanced < 4) { // Not a homerun
        newPlayerStats[teamKey][gameState.currentBatter].hits++;
      } else { // Homerun
        newPlayerStats[teamKey][gameState.currentBatter].hits++;
        newPlayerStats[teamKey][gameState.currentBatter].runs++;
        newPlayerStats[teamKey][gameState.currentBatter].rbi += 1;
      }
    } else {
      newPlayerStats[teamKey][gameState.currentBatter].atBats++;
    }
    
    // Update bases and score
    let newBases = [...gameState.bases];
    let newScore = [...gameState.score];
    let newOuts = gameState.outs;
    
    if (basesAdvanced > 0) {
      // Advance runners
      for (let i = 2; i >= 0; i--) {
        if (newBases[i] !== null) {
          const newBase = i + basesAdvanced;
          if (newBase >= 3) {
            // Runner scores
            newScore[gameState.currentTeam]++;
            runsScored++;
            // Find which player scored and update their runs
            const runnerPlayerIndex = newBases[i].playerIndex;
            newPlayerStats[teamKey][runnerPlayerIndex].runs++;
            // Add rbi to current player
            newPlayerStats[teamKey][gameState.currentBatter].rbi += 1;
          } else {
            newBases[newBase] = newBases[i];
          }
          newBases[i] = null;
        }
      }
      
      // Place batter on appropriate base
      if (basesAdvanced === 4) {
        // Homerun - batter scores
        newScore[gameState.currentTeam]++;
        runsScored++;
      } else {
        newBases[basesAdvanced - 1] = { 
          name: batter.name, 
          playerIndex: gameState.currentBatter 
        };
      }
    } else {
      newOuts++;
    }
    
    // Check for inning end
    let newInning = gameState.inning;
    let newTopOfInning = gameState.topOfInning;
    let newCurrentTeam = gameState.currentTeam;
    let newCurrentBatter = gameState.currentBatter;
    
    if (newOuts >= 3) {
      if (gameState.topOfInning) {
        newTopOfInning = false;
        newCurrentTeam = 1;
        newCurrentBatter = (previousBatter + 1) % 9;
      } else {
        newInning++;
        newTopOfInning = true;
        newCurrentTeam = 0;
        newCurrentBatter = (previousBatter + 1) % 9;
      }
      setPreviousBatter(gameState.currentBatter);
      newOuts = 0;
      newBases = [null, null, null];
    } else {
      newCurrentBatter = (newCurrentBatter + 1) % 9;
    }
    
    // Check for game end (9 innings)
    const gameOver = newInning > 9;
    
    const newGameState = {
      ...gameState,
      inning: newInning,
      topOfInning: newTopOfInning,
      outs: newOuts,
      bases: newBases,
      score: newScore,
      currentBatter: newCurrentBatter,
      currentTeam: newCurrentTeam,
      gameOver,
      playerStats: newPlayerStats
    };
    
    setGameState(newGameState);
    
    // Add to play by play
    setGameState(prev => ({
      ...prev,
      playByPlay: [...prev.playByPlay, {
        inning: gameState.inning,
        topOfInning: gameState.topOfInning,
        result,
        score: [...newScore],
        runsScored
      }]
    }));
    
    if (gameOver) {
      onGameOver(newGameState);
    }
  };

  const simulatePlay = (playType) => {
    const currentTeam = gameState.currentTeam === 0 ? team1 : team2;
    const batter = currentTeam.players[gameState.currentBatter];
    
    let result = '';
    let basesAdvanced = 0;
    let runsScored = 0;
    
    switch (playType) {
      case 'walk':
        result = `${batter.name} walks`;
        basesAdvanced = 1;
        
        // Update walks stat
        const newPlayerStats = { ...gameState.playerStats };
        const teamKey = gameState.currentTeam === 0 ? 'team1' : 'team2';
        newPlayerStats[teamKey][gameState.currentBatter].walks++;
        
        setGameState(prev => ({
          ...prev,
          playerStats: newPlayerStats
        }));
        break;
      case 'out':
        result = `${batter.name} is out`;
        basesAdvanced = 0;
        break;
      case 'single':
        result = `${batter.name} singles`;
        basesAdvanced = 1;
        break;
      case 'double':
        result = `${batter.name} doubles`;
        basesAdvanced = 2;
        break;
      case 'triple':
        result = `${batter.name} triples`;
        basesAdvanced = 3;
        break;
      case 'homerun':
        result = `${batter.name} HOMERUN!`;
        basesAdvanced = 4;
        runsScored = 1;
        break;
    }
    
    processPlayResult(result, basesAdvanced, runsScored);
  };

  const renderBase = (baseIndex, player) => (
    <div 
      className={`base ${baseIndex === 0 ? 'first' : baseIndex === 1 ? 'second' : 'third'} ${player ? 'occupied' : ''}`}
    >
      
    </div>
  );

  const currentTeam = gameState.currentTeam === 0 ? team1 : team2;
  const currentBatter = currentTeam.players[gameState.currentBatter];

  return (
    <div className="container">
      {/* Game Header */}
      <div className="game-header">
        <div className="game-score">
          {team1.name || 'Team 1'} {gameState.score[0]} - {gameState.score[1]} {team2.name || 'Team 2'}
        </div>
        <div className="game-status">
          {gameState.topOfInning ? 'Top' : 'Bottom'} {gameState.inning}, {gameState.outs} outs
        </div>
        <div className="game-status">
          Current Batter: {currentBatter?.name} (AVG: {currentBatter?.avg}, OBP: {currentBatter?.obp}, SLG: {currentBatter?.slg})
        </div>
      </div>

      {/* Game Controls */}
      <div className="game-controls">
        <button
          onClick={simulateNextPlay}
          disabled={gameState.gameOver}
          className="game-btn next-play-btn"
        >
          Next Play (Auto)
        </button>
        <button
          onClick={() => simulatePlay('out')}
          disabled={gameState.gameOver}
          className="game-btn"
        >
          Out
        </button>
        <button
          onClick={() => simulatePlay('walk')}
          disabled={gameState.gameOver}
          className="game-btn"
        >
          Walk
        </button>
        <button
          onClick={() => simulatePlay('single')}
          disabled={gameState.gameOver}
          className="game-btn"
        >
          Single
        </button>
        <button
          onClick={() => simulatePlay('double')}
          disabled={gameState.gameOver}
          className="game-btn"
        >
          Double
        </button>
        <button
          onClick={() => simulatePlay('triple')}
          disabled={gameState.gameOver}
          className="game-btn"
        >
          Triple
        </button>
        <button
          onClick={() => simulatePlay('homerun')}
          disabled={gameState.gameOver}
          className="game-btn"
        >
          Home Run
        </button>
        <button
          onClick={resetGame}
          className="game-btn"
        >
          Reset Game
        </button>
      </div>

      {/* Three Column Layout */}
      <main className="game-layout">
        {/* Left Column - Game Log */}
        <section className="game-log">
          <h3>Game Log</h3>
          <div className="game-log-content">
            {gameState.playByPlay.slice().reverse().map((play, index) => (
              <div key={index} className="log-entry">
                <strong>
                  {play.topOfInning ? 'Top' : 'Bottom'} {play.inning}:
                </strong> {play.result} - {play.score[0]}-{play.score[1]}
              </div>
            ))}
          </div>
        </section>

        {/* Middle Column - Baseball Field */}
        <section className="baseball-field">
          <div className="diamond">
            {renderBase(0, gameState.bases[0])}
            {renderBase(1, gameState.bases[1])}
            {renderBase(2, gameState.bases[2])}
            <div className="home-plate"></div>
          </div>
        </section>

        {/* Right Column - Box Score */}
        <section className="box-score">
          <h3>Box Score</h3>
          
          {/* Box Score Header with Labels */}
          <div className="box-score-header">
            <div className="player-name-label">Player</div>
            <div className="stats-labels">
              <span>AB</span>
              <span>H</span>
              <span>R</span>
              <span>RBI</span>
            </div>
          </div>
          
          <div className="team-stats">
            <div className="team-name">{team1.name || 'Team 1'}</div>
            {team1.players.map((player, idx) => (
              <div key={idx} className="player-stat">
                <div className="player-name">{player.name}</div>
                <div className="player-stats">
                  <span>{gameState.playerStats.team1[idx].atBats}</span>
                  <span>{gameState.playerStats.team1[idx].hits}</span>
                  <span>{gameState.playerStats.team1[idx].runs}</span>
                  <span>{gameState.playerStats.team1[idx].rbi}</span>
                </div>
              </div>
            ))}
          </div>
          
          <div className="team-stats">
            <div className="team-name">{team2.name || 'Team 2'}</div>
            {team2.players.map((player, idx) => (
              <div key={idx} className="player-stat">
                <div className="player-name">{player.name}</div>
                <div className="player-stats">
                  <span>{gameState.playerStats.team2[idx].atBats}</span>
                  <span>{gameState.playerStats.team2[idx].hits}</span>
                  <span>{gameState.playerStats.team2[idx].runs}</span>
                  <span>{gameState.playerStats.team2[idx].rbi}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
