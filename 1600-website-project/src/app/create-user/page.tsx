"use client";

import React, { useEffect, useState } from "react";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  onAuthStateChanged,
  signOut,
  sendEmailVerification,
  sendPasswordResetEmail,
} from "firebase/auth";
import { auth } from "../firebase/firebase";
import 'bootstrap/dist/css/bootstrap.min.css';

// Import your components
import AuthForm from "../components/AuthForm";
import Dashboard from "../components/Dashboard";
import ColordleGame from "../components/ColordleGame";

export default function Page() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [currentView, setCurrentView] = useState("auth"); // 'auth', 'dashboard', 'colordle'

  // Auth functions
  const handleSignUp = async (email: string, password: string) => {
    setLoading(true);
    setError("");
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      await sendEmailVerification(userCredential.user);
      alert("Account created! Please check your email for verification.");
    } catch (error: any) {
      let errorMessage = "Sign up failed. Please try again.";
      if (error.code === 'auth/email-already-in-use') {
        errorMessage = 'Email already exists! Try signing in instead.';
      } else if (error.code === 'auth/weak-password') {
        errorMessage = 'Password should be at least 6 characters.';
      } else if (error.code === 'auth/invalid-email') {
        errorMessage = 'Invalid email address.';
      }
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleSignIn = async (email: string, password: string) => {
    setLoading(true);
    setError("");
    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch (error: any) {
      let errorMessage = "Sign in failed. Please try again.";
      if (error.code === 'auth/invalid-credential') {
        errorMessage = 'Invalid email or password.';
      } else if (error.code === 'auth/user-not-found') {
        errorMessage = 'No account found with this email.';
      } else if (error.code === 'auth/wrong-password') {
        errorMessage = 'Incorrect password.';
      } else if (error.code === 'auth/invalid-email') {
        errorMessage = 'Invalid email address.';
      }
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleSignOut = async () => {
    try {
      await signOut(auth);
      console.log("✅ Signed out successfully");
    } catch (error: any) {
      console.error("Sign out error:", error);
      setError("Failed to sign out.");
    }
  };

  const handlePasswordReset = async (email: string) => {
    try {
      await sendPasswordResetEmail(auth, email);
      alert("Password reset email sent! Check your inbox.");
    } catch (error: any) {
      setError("Failed to send password reset email.");
    }
  };

  // Auth state listener
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      if (user) {
        console.log("✅ User is signed in:", user);
        setCurrentView("dashboard");
      } else {
        console.log("No user is signed in.");
        setCurrentView("auth");
      }
    });
    return () => unsubscribe();
  }, []);

  // Show loading state
  if (loading) {
    return (
      <div className="min-vh-100 d-flex justify-content-center align-items-center">
        <div className="text-center">
          <div className="spinner-border text-primary" style={{ width: '3rem', height: '3rem' }} role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <div className="mt-3 fs-4">Loading...</div>
        </div>
      </div>
    );
  }

  // Show auth form if not logged in
  if (!user) {
    return (
      <AuthForm 
        onSignUp={handleSignUp}
        onSignIn={handleSignIn}
        onPasswordReset={handlePasswordReset}
        loading={loading}
        error={error}
      />
    );
  }

  // Show authenticated app with navigation
  return (
    <div className="min-vh-100" style={{ background: '#f8f9fa' }}>
      {/* Header */}
      <header className="text-white py-3" 
              style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
        <div className="container-fluid px-4">
          <div className="d-flex justify-content-between align-items-center">
            <h1 className="h3 mb-0">
              {currentView === "dashboard" ? "🎯 Dashboard" : "🎨 Colordle"}
            </h1>
            <div className="d-flex align-items-center gap-3">
              <span className="d-none d-sm-inline">Welcome, {user?.email}!</span>
              <button 
                onClick={handleSignOut}
                className="btn btn-outline-light btn-sm"
              >
                Sign Out
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation Menu */}
      <nav className="bg-white border-bottom">
        <div className="container-fluid px-4 py-3">
          <div className="btn-group" role="group">
            <button 
              onClick={() => setCurrentView("dashboard")}
              className={`btn ${currentView === "dashboard" ? "btn-dark" : "btn-outline-dark"}`}
            >
              📊 Dashboard
            </button>
            <button 
              onClick={() => setCurrentView("colordle")}
              className={`btn ${currentView === "colordle" ? "btn-dark" : "btn-outline-dark"}`}
            >
              🎨 Play Colordle
            </button>
          </div>
        </div>
      </nav>
      
      <main className="container-fluid p-4">
        {currentView === "dashboard" && <Dashboard />}
        {currentView === "colordle" && <ColordleGame />}
      </main>
    </div>
  );
}