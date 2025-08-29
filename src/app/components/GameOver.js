export default function GameOver({ gameState, team1, team2, onRestart, onNewGame }) {
  const winner = gameState.score[0] > gameState.score[1] ? 
    (team1.name || 'Team 1') : 
    gameState.score[0] < gameState.score[1] ? 
      (team2.name || 'Team 2') : 
      'Tie';

  return (
    <main className="game-over">
      <h2>Game Over!</h2>
      <p className="final-score">
        Final Score: {team1.name || 'Team 1'} {gameState.score[0]} - {gameState.score[1]} {team2.name || 'Team 2'}
      </p>
      <p className="winner-announcement">
        {winner === 'Tie' ? "It's a tie!" : `${winner} wins!`}
      </p>
      
      <section className="game-over-buttons">
        <button
          onClick={onRestart}
          className="restart-btn"
        >
          Play Again (Same Teams)
        </button>
        <button
          onClick={onNewGame}
          className="new-game-btn"
        >
          New Teams
        </button>
      </section>
    </main>
  );
}
