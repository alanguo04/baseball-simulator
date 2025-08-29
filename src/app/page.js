"use client";
import { useState } from "react";
import Header from "./components/Header";
import TeamSetup from "./components/TeamSetup";
import Game from "./components/Game";
import GameOver from "./components/GameOver";
import "./css/home.css";

function getDefaultPlayers() {
  return Array.from({ length: 9 }, (_, i) => ({
    name: `Player ${i + 1}`,
    avg: "0.300",
    obp: "0.400",
    slg: "0.500",
  }));
}

function getDefaultTeams() {
  return {
    team1: {
      name: "Home Team",
      players: getDefaultPlayers()
    },
    team2: {
      name: "Away Team", 
      players: getDefaultPlayers()
    }
  };
}

export default function Home() {
  const [teams, setTeams] = useState(getDefaultTeams());
  const [gameCreated, setGameCreated] = useState(false);
  const [gameState, setGameState] = useState(null);

  const handleCreateGame = () => {
    setGameCreated(true);
    setGameState(null);
  };

  const handleGameOver = (finalGameState) => {
    setGameState(finalGameState);
  };

  const handleRestart = () => {
    setGameState(null);
  };

  const handleNewGame = () => {
    setGameCreated(false);
    setGameState(null);
    setTeams(getDefaultTeams());
  };

  return (
    <div>
      <Header />
      
      {!gameCreated && (
        <>
          <TeamSetup 
            team1={teams.team1} 
            setTeam1={(team1) => setTeams({ ...teams, team1 })}
            team2={teams.team2} 
            setTeam2={(team2) => setTeams({ ...teams, team2 })}
          />
          
          <section className="create-game-container">
            <button
              onClick={handleCreateGame}
              className="create-btn"
            >
              Create Game
            </button>
          </section>
        </>
      )}

      {gameCreated && !gameState && (
        <section className="container">
          
          <Game 
            team1={teams.team1} 
            team2={teams.team2} 
            onGameOver={handleGameOver}
            onRestart={handleRestart}
          />

          <div className="reset-teams-container">
            <button
              onClick={handleNewGame}
              className="game-btn"
            >
              Reset Teams
            </button>
          </div>
        </section>
      )}

      {gameState && (
        <section className="container">
          <GameOver 
            gameState={gameState}
            team1={teams.team1}
            team2={teams.team2}
            onRestart={handleRestart}
            onNewGame={handleNewGame}
          />
        </section>
      )}
    </div>
  );
}
