"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

function visitorId(): string {
  try {
    let id = localStorage.getItem("cupidon-vid");
    if (!id) {
      id = crypto.randomUUID();
      localStorage.setItem("cupidon-vid", id);
    }
    return id;
  } catch {
    return crypto.randomUUID();
  }
}

function send(type: "visit" | "install") {
  fetch("/api/track", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ type, id: visitorId() }),
    keepalive: true,
  }).catch(() => {});
}

/** Enregistre le service worker et compte les visites et les installations. */
export default function PwaTracker() {
  const pathname = usePathname();
  const isAdmin = pathname.startsWith("/admin");

  useEffect(() => {
    if (isAdmin) return;
    send("visit");
  }, [isAdmin]);

  useEffect(() => {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => {});
    }
    const onInstalled = () => send("install");
    window.addEventListener("appinstalled", onInstalled);
    return () => window.removeEventListener("appinstalled", onInstalled);
  }, []);

  return null;
}
