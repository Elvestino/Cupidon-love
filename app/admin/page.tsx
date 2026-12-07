"use client";

import { useState, type FormEvent } from "react";
import "./admin.css";

interface Stats {
  totals: { views: number; uniqueVisitors: number; installs: number };
  days: { date: string; visitors: number; views: number }[];
}

export default function AdminPage() {
  const [password, setPassword] = useState("");
  const [stats, setStats] = useState<Stats | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function load(e?: FormEvent) {
    e?.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/admin/stats", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const json = await res.json();
      if (!res.ok) {
        setStats(null);
        setError(json.error ?? "Erreur.");
      } else {
        setStats(json);
      }
    } catch {
      setError("Impossible de joindre le serveur.");
    } finally {
      setLoading(false);
    }
  }

  const max = stats ? Math.max(1, ...stats.days.map((d) => d.visitors)) : 1;

  return (
    <main className="admin">
      <h1>Cupidon · Admin</h1>

      {!stats && (
        <form className="admin-card" onSubmit={load}>
          <label>
            Mot de passe
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
            />
          </label>
          {error && <p className="admin-error">{error}</p>}
          <button type="submit" disabled={loading || !password}>
            {loading ? "Chargement…" : "Entrer"}
          </button>
        </form>
      )}

      {stats && (
        <>
          <div className="admin-tiles">
            <div className="admin-tile">
              <span>{stats.totals.uniqueVisitors}</span>
              Visiteurs uniques
            </div>
            <div className="admin-tile">
              <span>{stats.totals.views}</span>
              Visites au total
            </div>
            <div className="admin-tile">
              <span>{stats.totals.installs}</span>
              Installations
            </div>
          </div>

          <div className="admin-card">
            <h2>Visiteurs uniques, 14 derniers jours</h2>
            <ul className="admin-bars">
              {stats.days.map((d) => (
                <li key={d.date}>
                  <b>{d.visitors}</b>
                  <div className="bar" style={{ height: `${(d.visitors / max) * 100}%` }} />
                  <small>{d.date.slice(8)}/{d.date.slice(5, 7)}</small>
                </li>
              ))}
            </ul>
          </div>

          <button className="admin-refresh" onClick={() => load()} disabled={loading}>
            {loading ? "Chargement…" : "Actualiser"}
          </button>
        </>
      )}
    </main>
  );
}
