'use client';

import { useState } from 'react';
import Image from 'next/image';

export default function Header() {
  const [showInfo, setShowInfo] = useState(false);

  return (
    <>
      <header className="header">
        <div className="container">
          <div className="header-content" style={{ position: 'relative' }}>
            <h1 className="header-title" style={{ zIndex: 2 }}>
              Baseball Simulator
            </h1>
            <Image
              src="/baseball.png"
              alt="Baseball Icon Clipart"
              width={48}
              height={48}
              className="header-baseball-img"
              style={{ position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%, -50%)', zIndex: 1 }}
            />
            <button
              className="info-btn"
              onClick={() => setShowInfo(true)}
              aria-label="Information"
              style={{ zIndex: 2 }}
            >
              i
            </button>
          </div>
        </div>
      </header>

      {showInfo && (
        <div className="modal-overlay" onClick={() => setShowInfo(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <button
              className="modal-close"
              onClick={() => setShowInfo(false)}
            >
              ×
            </button>
            <h2>How to Use Baseball Simulator</h2>
            <p className="modal-intro">
              Welcome to Baseball Simulator! Here's how to play:
            </p>
            <ol className="modal-instructions">
              <li><strong>Set up your teams:</strong> Enter team names and player statistics for 9 players on each team.</li>
              <li><strong>Player stats:</strong> Enter each player's name, batting average (AVG), on-base percentage (OBP), and slugging percentage (SLG).</li>
              <li><strong>Create the game:</strong> Click "Create Game" to start the simulation.</li>
              <li><strong>Play by play:</strong> Use the "Next Play" button to advance through the game. Each play will show the result and update the bases and score. You can also select your own play outcome manually.</li>
              <li><strong>Game log:</strong> View all plays and their outcomes on the left side.</li>
              <li><strong>Baseball field:</strong> Watch the bases light up as players advance around the diamond.</li>
              <li><strong>Box score:</strong> Track player statistics including at-bats, hits, runs, and RBIs.</li>
            </ol>
            <p className="modal-conclusion">
              The game automatically calculates outcomes based on player statistics and baseball rules. More information in ReadMe. Enjoy your baseball simulation!
            </p>
          </div>
        </div>
      )}
    </>
  );
}
