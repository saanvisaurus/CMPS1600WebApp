"use client";

import { useState, useEffect } from 'react';
import { signOut, onAuthStateChanged } from 'firebase/auth';
import { auth } from '../firebase/firebase';
import 'bootstrap/dist/css/bootstrap.min.css';

export default function ColordleGame() {
  const [user, setUser] = useState<any>(null);
  const [targetColor, setTargetColor] = useState({ r: 0, g: 0, b: 0 });
  const [guesses, setGuesses] = useState<{ r: number; g: number; b: number }[]>([]);
  const [currentR, setCurrentR] = useState("");
  const [currentG, setCurrentG] = useState("");
  const [currentB, setCurrentB] = useState("");
  const [gameOver, setGameOver] = useState(false);
  const [won, setWon] = useState(false);
  const [score, setScore] = useState(0);
  const [message, setMessage] = useState("");

  // Auth state listener
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
    });
    return () => unsubscribe();
  }, []);

  const generateRandomColor = () => {
    return {
      r: Math.floor(Math.random() * 256),
      g: Math.floor(Math.random() * 256),
      b: Math.floor(Math.random() * 256)
    };
  };

  const initGame = () => {
    const newTarget = generateRandomColor();
    setTargetColor(newTarget);
    setGuesses([]);
    setCurrentR("");
    setCurrentG("");
    setCurrentB("");
    setGameOver(false);
    setWon(false);
    setMessage(`Guess the RGB values! You have ${6 - guesses.length} attempts left`);
  };

  const rgbToHex = (r: number, g: number, b: number) => {
    return "#" + [r, g, b].map(x => {
      const hex = x.toString(16);
      return hex.length === 1 ? "0" + hex : hex;
    }).join("").toUpperCase();
  };

  const getColorFeedback = (guess: number, target: number) => {
    const diff = Math.abs(guess - target);
    if (diff === 0) return { text: "Perfect!", color: "#4CAF50" };
    if (diff <= 10) return { text: "Very close!", color: "#8BC34A" };
    if (diff <= 30) return { text: "Close", color: "#FFC107" };
    if (diff <= 60) return { text: "Warm", color: "#FF9800" };
    return { text: "Cold", color: "#F44336" };
  };

  const handleGuess = () => {
    const r = parseInt(currentR);
    const g = parseInt(currentG);
    const b = parseInt(currentB);

    if (isNaN(r) || isNaN(g) || isNaN(b) || 
        r < 0 || r > 255 || g < 0 || g > 255 || b < 0 || b > 255) {
      setMessage("Please enter valid RGB values (0-255)");
      return;
    }

    const newGuess = { r, g, b };
    const newGuesses = [...guesses, newGuess];
    setGuesses(newGuesses);

    if (r === targetColor.r && g === targetColor.g && b === targetColor.b) {
      setGameOver(true);
      setWon(true);
      setScore(score + 1);
      setMessage(`🎉 Perfect! You found the color!`);
    } else if (newGuesses.length >= 6) {
      setGameOver(true);
      setWon(false);
      setMessage(`Game Over! Better luck next time!`);
    } else {
      setMessage(`${6 - newGuesses.length} attempts left`);
    }

    setCurrentR("");
    setCurrentG("");
    setCurrentB("");
  };

  const handleSignOut = async () => {
    try {
      await signOut(auth);
    } catch (error: any) {
      console.error("Sign out error:", error);
    }
  };

  useEffect(() => {
    initGame();
  }, []);

  return (
    <div className="min-vh-100" style={{ background: '#f8f9fa' }}>
      <div className="container py-4">
        <div className="text-center mb-4">
          <h1 className="display-4 fw-bold mb-2">🎨 Colordle</h1>
          <p className="lead">Guess the RGB values of the mystery color!</p>
        </div>

        {/* Target Color Display */}
        <div className="row justify-content-center mb-4">
          <div className="col-md-8">
            <div className="card shadow-sm">
              <div className="card-body text-center p-4">
                <h5 className="card-title mb-3">Mystery Color</h5>
                <div
                  className="mx-auto rounded-3 border border-dark border-3"
                  style={{
                    width: "200px",
                    height: "200px",
                    backgroundColor: `rgb(${targetColor.r}, ${targetColor.g}, ${targetColor.b})`
                  }}
                />
                {gameOver && (
                  <div className="mt-3">
                    <p className="mb-1 fw-bold fs-5">
                      RGB({targetColor.r}, {targetColor.g}, {targetColor.b})
                    </p>
                    <p className="text-muted">{rgbToHex(targetColor.r, targetColor.g, targetColor.b)}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Guess Input */}
        <div className="row justify-content-center mb-4">
          <div className="col-md-8">
            <div className="card shadow-sm">
              <div className="card-body p-4">
                <div className="row g-3 mb-3">
                  <div className="col-md-4">
                    <label className="form-label fw-semibold text-danger">Red (0-255)</label>
                    <input
                      type="number"
                      className="form-control form-control-lg"
                      placeholder="R"
                      min="0"
                      max="255"
                      value={currentR}
                      onChange={(e) => setCurrentR(e.target.value)}
                      disabled={gameOver}
                    />
                  </div>
                  <div className="col-md-4">
                    <label className="form-label fw-semibold text-success">Green (0-255)</label>
                    <input
                      type="number"
                      className="form-control form-control-lg"
                      placeholder="G"
                      min="0"
                      max="255"
                      value={currentG}
                      onChange={(e) => setCurrentG(e.target.value)}
                      disabled={gameOver}
                    />
                  </div>
                  <div className="col-md-4">
                    <label className="form-label fw-semibold text-primary">Blue (0-255)</label>
                    <input
                      type="number"
                      className="form-control form-control-lg"
                      placeholder="B"
                      min="0"
                      max="255"
                      value={currentB}
                      onChange={(e) => setCurrentB(e.target.value)}
                      disabled={gameOver}
                    />
                  </div>
                </div>

                <button 
                  onClick={handleGuess}
                  disabled={gameOver}
                  className="btn btn-lg w-100 text-white fw-semibold"
                  style={{ background: gameOver ? '#6c757d' : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}
                >
                  {gameOver ? 'Game Over' : 'Submit Guess'}
                </button>

                {message && (
                  <div className={`alert ${won ? 'alert-success' : 'alert-info'} mt-3 mb-0`} role="alert">
                    {message}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Guesses History */}
        <div className="row justify-content-center mb-4">
          <div className="col-md-8">
            <div className="card shadow-sm">
              <div className="card-body p-4">
                <h5 className="card-title mb-3">Your Guesses ({guesses.length}/6)</h5>
                
                {guesses.length === 0 ? (
                  <p className="text-muted text-center">No guesses yet. Start guessing!</p>
                ) : (
                  <div className="table-responsive">
                    <table className="table table-hover">
                      <thead>
                        <tr>
                          <th>#</th>
                          <th>Color</th>
                          <th>R</th>
                          <th>G</th>
                          <th>B</th>
                          <th>Feedback</th>
                        </tr>
                      </thead>
                      <tbody>
                        {guesses.map((guess, index) => {
                          const rFeedback = getColorFeedback(guess.r, targetColor.r);
                          const gFeedback = getColorFeedback(guess.g, targetColor.g);
                          const bFeedback = getColorFeedback(guess.b, targetColor.b);
                          
                          return (
                            <tr key={index}>
                              <td className="fw-semibold">{index + 1}</td>
                              <td>
                                <div
                                  className="rounded border border-secondary"
                                  style={{
                                    width: "50px",
                                    height: "50px",
                                    backgroundColor: `rgb(${guess.r}, ${guess.g}, ${guess.b})`
                                  }}
                                />
                              </td>
                              <td>
                                <span className="badge bg-danger fs-6">{guess.r}</span>
                                <br />
                                <small style={{ color: rFeedback.color }}>{rFeedback.text}</small>
                              </td>
                              <td>
                                <span className="badge bg-success fs-6">{guess.g}</span>
                                <br />
                                <small style={{ color: gFeedback.color }}>{gFeedback.text}</small>
                              </td>
                              <td>
                                <span className="badge bg-primary fs-6">{guess.b}</span>
                                <br />
                                <small style={{ color: bFeedback.color }}>{bFeedback.text}</small>
                              </td>
                              <td>
                                {guess.r === targetColor.r && guess.g === targetColor.g && guess.b === targetColor.b ? (
                                  <span className="badge bg-success fs-6">✓ Perfect!</span>
                                ) : (
                                  <span className="text-muted">Keep trying</span>
                                )}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="row justify-content-center">
          <div className="col-md-8">
            <div className="d-flex gap-3 justify-content-center">
              <button 
                onClick={initGame}
                className="btn btn-lg btn-primary"
              >
                🔄 New Game
              </button>
              
              <div className="btn btn-lg btn-warning fw-bold">
                Score: {score}
              </div>
            </div>
          </div>
        </div>

        {/* Instructions */}
        <div className="row justify-content-center mt-4">
          <div className="col-md-8">
            <div className="card shadow-sm bg-light">
              <div className="card-body p-4">
                <h5 className="card-title">📖 How to Play:</h5>
                <ul className="mb-0">
                  <li>Guess the RGB values (0-255) of the mystery color</li>
                  <li>You have 6 attempts to find the exact color</li>
                  <li>After each guess, you'll get feedback for each RGB component:
                    <ul>
                      <li><strong className="text-success">Perfect!</strong> - Exact match (0 difference)</li>
                      <li><strong style={{ color: '#8BC34A' }}>Very close!</strong> - Within 10</li>
                      <li><strong className="text-warning">Close</strong> - Within 30</li>
                      <li><strong style={{ color: '#FF9800' }}>Warm</strong> - Within 60</li>
                      <li><strong className="text-danger">Cold</strong> - More than 60 away</li>
                    </ul>
                  </li>
                  <li>The actual RGB values and hex code are revealed when the game ends</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}