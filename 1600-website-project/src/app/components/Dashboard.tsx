"use client";

import { useState, useEffect } from 'react';
import { signOut, onAuthStateChanged } from 'firebase/auth';
import { auth } from '../firebase/firebase';
import Link from 'next/link';

export default function Dashboard() {
  const [user, setUser] = useState<any>(null);

  // Auth state listener
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
    });
    return () => unsubscribe();
  }, []);

  const handleSignOut = async () => {
    try {
      await signOut(auth);
    } catch (error: any) {
      console.error("Sign out error:", error);
    }
  };

  return (
    <div>
      <header style={{ 
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)", 
        color: "white", 
        padding: "1rem 2rem",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center"
      }}>
        <h1>🎯 Dashboard</h1>
        <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
          <span>Welcome, {user?.email}!</span>
          <button 
            onClick={handleSignOut}
            style={{ 
              padding: "0.5rem 1rem", 
              background: "rgba(255,255,255,0.2)", 
              color: "white", 
              border: "1px solid white", 
              borderRadius: "4px",
              cursor: "pointer"
            }}
          >
            Sign Out
          </button>
        </div>
      </header>

      <div style={{ padding: "2rem", maxWidth: "800px", margin: "0 auto" }}>
        <h2>Your Games</h2>
        
        <div style={{ 
          display: "grid", 
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", 
          gap: "1.5rem", 
          marginTop: "2rem" 
        }}>
          <div style={{ 
            background: "white", 
            padding: "2rem", 
            borderRadius: "12px", 
            boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
            border: "2px solid #e0e0e0",
            cursor: "pointer",
            transition: "all 0.3s ease",
            textAlign: "center"
          }} 
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "translateY(-5px)";
            e.currentTarget.style.boxShadow = "0 8px 15px rgba(0,0,0,0.2)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = "0 4px 6px rgba(0,0,0,0.1)";
          }}
          >
            <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>🎨</div>
            <h3 style={{ color: "#333", marginBottom: "0.5rem" }}>Colordle</h3>
            <p style={{ color: "#666" }}>Guess the hex color in 5 attempts</p>
          </div>

          <div style={{ 
            background: "#f5f5f5", 
            padding: "2rem", 
            borderRadius: "12px", 
            border: "2px dashed #ccc",
            textAlign: "center"
          }}>
            <div style={{ fontSize: "3rem", marginBottom: "1rem", opacity: 0.5 }}>🕹️</div>
            <h3 style={{ color: "#999", marginBottom: "0.5rem" }}>More Games</h3>
            <p style={{ color: "#999" }}>Coming soon...</p>
          </div>
        </div>

        <div style={{ 
          marginTop: "3rem", 
          padding: "1.5rem", 
          background: "#e3f2fd",
          borderRadius: "8px"
        }}>
          <h3>Your Stats</h3>
          <div style={{ display: "flex", gap: "2rem", marginTop: "1rem" }}>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: "2rem", fontWeight: "bold", color: "#2196F3" }}>0</div>
              <div style={{ color: "#666" }}>Games Played</div>
            </div>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: "2rem", fontWeight: "bold", color: "#4CAF50" }}>0</div>
              <div style={{ color: "#666" }}>High Score</div>
            </div>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: "2rem", fontWeight: "bold", color: "#FF9800" }}>0%</div>
              <div style={{ color: "#666" }}>Win Rate</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}