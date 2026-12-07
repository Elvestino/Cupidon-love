import { getStore } from "@netlify/blobs";

/**
 * Stockage des statistiques.
 * - En ligne (Netlify) : Netlify Blobs, persistant.
 * - En local (npm run dev) : simple mémoire, remise à zéro à chaque redémarrage.
 *
 * Chaque événement est un blob avec une clé unique, pour éviter les conflits d'écriture :
 *   v/AAAA-MM-JJ/<idVisiteur>   un visiteur unique par jour
 *   p/AAAA-MM-JJ/<aléatoire>    une visite de page
 *   i/<idVisiteur>              une installation (une par appareil)
 */
const memory = new Map<string, string>();

function blobs() {
  try {
    return getStore({ name: "cupidon-stats", consistency: "strong" });
  } catch {
    return null;
  }
}

export async function put(key: string, value = "1"): Promise<void> {
  const store = blobs();
  if (store) {
    try {
      await store.set(key, value);
      return;
    } catch {
      // repli sur la mémoire (développement local)
    }
  }
  memory.set(key, value);
}

export async function listKeys(prefix: string): Promise<string[]> {
  const store = blobs();
  if (store) {
    try {
      const { blobs: items } = await store.list({ prefix });
      return items.map((b) => b.key);
    } catch {
      // repli sur la mémoire
    }
  }
  return [...memory.keys()].filter((k) => k.startsWith(prefix));
}
