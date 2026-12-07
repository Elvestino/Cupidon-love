"use client";

import { useCallback, useState } from "react";
import InstallButton from "../components/InstallButton";
import FloatingHearts from "../components/FloatingHearts";
import Logo from "../components/Logo";
import LoveForm from "../components/LoveForm";
import LoveResult from "../components/LoveResult";
import Splash from "../components/Splash";
import type { LoveComputation } from "../lib/love";

export default function Home() {
  const [ready, setReady] = useState(false);
  const [run, setRun] = useState<{ id: number; data: LoveComputation } | null>(null);

  const finishSplash = useCallback(() => setReady(true), []);
  const handleResult = useCallback(
    (data: LoveComputation) => setRun((prev) => ({ id: (prev?.id ?? 0) + 1, data })),
    [],
  );

  if (!ready) return <Splash onDone={finishSplash} />;

  return (
    <>
      <FloatingHearts />
      <main className="app">
        <header className="header">
          <Logo animated className="header-logo" />
          <h1 className="brand">Cupidon</h1>
          <p className="tagline">Le calculateur d’amour qui compte les lettres… et les battements de coeur.</p>
        </header>

        <section className="card">
          <LoveForm onResult={handleResult} />
        </section>

        {run && <LoveResult key={run.id} data={run.data} />}

        <InstallButton />

        <footer className="footer">Fait par Elvestino : l’amour ne se calcule pas vraiment. C'est juste un jeu</footer>
      </main>
    </>
  );
}
