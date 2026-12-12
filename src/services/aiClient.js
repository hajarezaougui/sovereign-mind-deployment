import { entities } from '@/mock/entities';

/** Names of the group's entities, sent to the AI so it only refers to known ones. */
export const groupEntityNames = () => entities.map((e) => e.name);

let tokenProvider = null;
/** Called by the (future) auth layer: () => Promise<string | null> returning a Supabase access token. */
export function setTokenProvider(fn) { tokenProvider = fn; }

const ERRORS = {
  unauthorized: 'Connexion requise. En local, mettez DEV_AUTH_BYPASS=true dans .env.local ; en production, connectez-vous.',
  rate_limited: 'Trop de requêtes, réessayez dans une minute.',
  file_too_large: 'Fichier trop volumineux (4 Mo maximum).',
  unsupported_file_type: 'Type de fichier non pris en charge (PDF, CSV ou TXT).',
  llm_unavailable: "Le fournisseur d'IA a échoué ou aucune clé API n'est configurée sur le serveur.",
};

export async function postAi(path, body) {
  const headers = { 'Content-Type': 'application/json' };
  const token = tokenProvider ? await tokenProvider() : null;
  if (token) headers.Authorization = `Bearer ${token}`;
  let res;
  try {
    res = await fetch(path, { method: 'POST', headers, body: JSON.stringify(body) });
  } catch {
    throw new Error("Serveur API injoignable. En local, lancez « npm run dev:full » (et non « npm run dev »).");
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const detail = data.detail ? ` — ${data.detail}` : '';
    throw new Error((ERRORS[data.error] ?? `Erreur ${res.status}`) + detail);
  }
  return data;
}
