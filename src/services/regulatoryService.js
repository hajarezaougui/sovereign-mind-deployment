import { postAi, groupEntityNames } from '@/services/aiClient';
/**
 * regulatoryService.js
 * Fetches the latest Moroccan laws & regulations from official sources.
 * Falls back to realistic mock data when scraping fails (CORS / network).
 */

// Live retrieval of official sites is OPT-IN. Browsers cannot read those sites
// directly (CORS), so a proxy you control must be configured, e.g.
//   VITE_REGULATORY_PROXY_URL=https://your-proxy.example.com/?url=
// Without it the app uses clearly labelled sample data and makes no request.
const PROXY_URL = (import.meta.env.VITE_REGULATORY_PROXY_URL || '').trim();

// ─── Mock data — 12 realistic recent Moroccan texts ──────────────────────────
const RAW_SAMPLE_REGULATIONS = [
  {
    id: 'mock-1',
    title: 'Circulaire n°717 relative à la TVA sur les services numériques fournis par des non-résidents',
    type: 'Circulaire',
    source: 'tax.gov.ma',
    date: '2025-04-10',
    excerpt: "La présente circulaire précise les modalités d'application de la taxe sur la valeur ajoutée (TVA) aux prestations de services numériques fournies au Maroc par des entreprises non-résidentes, conformément aux dispositions de la Loi de Finances 2024. Les plateformes étrangères dépassant le seuil de chiffre d'affaires de 500 000 MAD sont désormais tenues de s'immatriculer à la TVA.",
    url: 'https://www.tax.gov.ma/fr/actualites/circulaire-717',
    isPdf: false,
    raw_text: "Circulaire n°717 — TVA services numériques non-résidents. Champ d'application : services de streaming, SaaS, cloud, publicité en ligne. Seuil d'immatriculation : 500 000 MAD de CA annuel au Maroc. Taux applicable : 20%. Déclaration trimestrielle obligatoire. Entrée en vigueur : 1er juillet 2025.",
  },
  {
    id: 'mock-2',
    title: 'Dahir n°1-24-65 portant promulgation de la Loi de Finances rectificative 2025',
    type: 'Dahir',
    source: 'sgg.gov.ma',
    date: '2025-03-28',
    excerpt: "La loi de finances rectificative 2025 introduit des ajustements budgétaires significatifs liés à l'accélération des programmes d'investissement public et à la révision des prévisions de recettes fiscales. Elle prévoit notamment une augmentation de 8% du budget d'investissement de l'État et une révision du taux de croissance prévisionnel à 3,7%.",
    url: 'https://www.sgg.gov.ma/BO/bulletin/fr/2025/BO_7489.pdf',
    isPdf: true,
    raw_text: "Dahir n°1-24-65 — Loi de Finances rectificative 2025. Recettes fiscales révisées à la hausse de 4,2 Mds MAD. Déficit budgétaire maintenu à 4,0% du PIB. Nouvelles allocations : infrastructure 12 Mds MAD, social 6 Mds MAD. Emprunt extérieur autorisé : 25 Mds MAD.",
  },
  {
    id: 'mock-3',
    title: 'Décret n°2-24-418 fixant les conditions et modalités d\'octroi des agréments aux sociétés de gestion d\'actifs',
    type: 'Décret',
    source: 'sgg.gov.ma',
    date: '2025-03-15',
    excerpt: "Ce décret définit le cadre réglementaire pour l'agrément des sociétés de gestion d'actifs collectifs au Maroc, renforçant les exigences en matière de capital minimum, de gouvernance et de reporting à l'AMMC. Le capital minimum est porté à 10 millions de dirhams.",
    url: 'https://www.sgg.gov.ma/BO/bulletin/fr/2025/BO_7485.pdf',
    isPdf: true,
    raw_text: "Décret n°2-24-418 — Agréments sociétés gestion d'actifs. Capital minimum : 10 MDH (contre 5 MDH précédemment). Composition du conseil d'administration : 1/3 administrateurs indépendants. Reporting AMMC : trimestriel sur les risques, annuel sur la gouvernance. Délai de mise en conformité : 18 mois.",
  },
  {
    id: 'mock-4',
    title: 'Note de service n°2025/012 relative au traitement fiscal des plus-values de cession de valeurs mobilières',
    type: 'Note de service',
    source: 'tax.gov.ma',
    date: '2025-03-02',
    excerpt: "Cette note de service clarifie le régime fiscal applicable aux plus-values réalisées lors de la cession de valeurs mobilières cotées en bourse de Casablanca par les personnes morales résidentes, en précisant les conditions d'exonération et les modalités de calcul de la plus-value nette imposable.",
    url: 'https://www.tax.gov.ma/fr/actualites/note-2025-012',
    isPdf: false,
    raw_text: "Note 2025/012 — Plus-values cession valeurs mobilières. Taux d'imposition : 20% IS pour personnes morales. Exonération : titres détenus > 2 ans si réinvestissement dans les 12 mois. Assiette : différence entre prix de cession et valeur nette comptable. Application rétroactive aux cessions 2024.",
  },
  {
    id: 'mock-5',
    title: 'Loi n°103-12 modifiée — Renforcement des exigences de fonds propres des établissements de crédit',
    type: 'Loi',
    source: 'sgg.gov.ma',
    date: '2025-02-20',
    excerpt: "La modification de la loi bancaire n°103-12 introduit des exigences renforcées en matière de fonds propres réglementaires pour les banques marocaines, alignant le cadre prudentiel national sur les normes Bâle III intégrales. Les établissements disposent d'un délai de transition de 36 mois.",
    url: 'https://www.sgg.gov.ma/BO/bulletin/fr/2025/BO_7480.pdf',
    isPdf: true,
    raw_text: "Loi 103-12 modifiée — Fonds propres établissements de crédit. Ratio CET1 minimum : 9,5% (contre 8% actuellement). NSFR et LCR obligatoires à 100%. Ratio de levier minimum : 3%. Buffer contra-cyclique : jusqu'à 2,5% selon conjoncture. Délai de transition : 36 mois à compter de la promulgation.",
  },
  {
    id: 'mock-6',
    title: 'Arrêté du Ministre des Finances n°3847-24 relatif aux obligations de déclaration automatique des comptes financiers (CRS/DAC2)',
    type: 'Arrêté',
    source: 'tax.gov.ma',
    date: '2025-02-05',
    excerpt: "Cet arrêté précise les modalités pratiques de la déclaration automatique des informations sur les comptes financiers dans le cadre de la Norme Commune de Déclaration (NCD/CRS) et des accords bilatéraux d'échange automatique. Les institutions financières marocaines doivent transmettre les données avant le 30 juin de chaque année.",
    url: 'https://www.tax.gov.ma/fr/actualites/arrete-3847-24',
    isPdf: false,
    raw_text: "Arrêté 3847-24 — CRS/DAC2 déclaration automatique comptes financiers. Périmètre : comptes > 50 000 USD détenus par résidents étrangers. Format : XML OCDE version 2.0. Délai de transmission : 30 juin de chaque exercice. Sanctions en cas de retard : 5 000 MAD par compte non déclaré. Première déclaration : exercice 2024, dépôt avant 30/06/2025.",
  },
  {
    id: 'mock-7',
    title: 'Circulaire Bank Al-Maghrib n°5/W/2025 relative à la finance participative — Nouveaux produits Mourabaha immobilière',
    type: 'Circulaire',
    source: 'tax.gov.ma',
    date: '2025-01-28',
    excerpt: "La circulaire BAM n°5/W/2025 encadre le lancement de nouveaux produits de finance participative, notamment la Mourabaha immobilière à destination des particuliers, et précise les conditions de provisionnement et de classification des créances participatives.",
    url: 'https://www.tax.gov.ma/fr/actualites/circ-bam-5-2025',
    isPdf: false,
    raw_text: "Circulaire BAM 5/W/2025 — Finance participative Mourabaha immobilière. Nouveaux produits autorisés : Mourabaha logement social, Ijara Wa Iqtina résidentielle. Taux de provisionnement : 2% encours sain, 20% douteux. Comité Charia obligatoire dans chaque banque participative. Plafond financement : 3 millions MAD par ménage.",
  },
  {
    id: 'mock-8',
    title: 'Dahir n°1-24-112 portant promulgation de la loi relative à la cybersécurité et à la protection des données personnelles',
    type: 'Dahir',
    source: 'sgg.gov.ma',
    date: '2025-01-15',
    excerpt: "Cette loi instaure un cadre juridique complet pour la cybersécurité des infrastructures critiques et renforce les obligations des opérateurs de services numériques en matière de protection des données personnelles, s'alignant sur le RGPD européen. Une autorité nationale de cybersécurité est créée.",
    url: 'https://www.sgg.gov.ma/BO/bulletin/fr/2025/BO_7472.pdf',
    isPdf: true,
    raw_text: "Dahir 1-24-112 — Cybersécurité et protection données personnelles. Création ANCS (Autorité Nationale de Cybersécurité). Obligation de notification des incidents sous 72h. DPIA obligatoire pour les traitements à risque élevé. Amendes : jusqu'à 3% du CA mondial. DPO obligatoire pour les opérateurs > 500 employés ou traitant données sensibles.",
  },
  {
    id: 'mock-9',
    title: 'Note de service n°2024/089 — Modalités de déduction des charges d\'intérêt des établissements financiers (thin capitalisation)',
    type: 'Note de service',
    source: 'tax.gov.ma',
    date: '2024-12-20',
    excerpt: "Cette note précise les nouvelles règles de thin capitalisation applicables aux établissements financiers pour la déduction des charges d'intérêt versées aux entreprises liées, fixant le ratio dette/fonds propres à 3:1 pour la déductibilité fiscale.",
    url: 'https://www.tax.gov.ma/fr/actualites/note-2024-089',
    isPdf: false,
    raw_text: "Note 2024/089 — Thin capitalisation établissements financiers. Ratio dette/FP maximum pour déductibilité : 3:1. Excédent d'intérêts : réintégration dans le résultat fiscal. Report des intérêts non déduits : 5 exercices. Application : exercices ouverts au 1er janvier 2025. Exception : groupes financiers sous surveillance prudentielle BAM.",
  },
  {
    id: 'mock-10',
    title: 'Décret n°2-24-892 relatif aux obligations ESG et à la publication d\'informations extra-financières',
    type: 'Décret',
    source: 'sgg.gov.ma',
    date: '2024-12-10',
    excerpt: "Ce décret rend obligatoire la publication d'informations extra-financières (ESG) pour les sociétés cotées et les établissements de crédit dont le total bilan dépasse 5 milliards de dirhams, conformément aux recommandations du Comité de Bâle et des standards ISSB.",
    url: 'https://www.sgg.gov.ma/BO/bulletin/fr/2024/BO_7468.pdf',
    isPdf: true,
    raw_text: "Décret 2-24-892 — Reporting ESG obligatoire. Périmètre : sociétés cotées + établissements bilan > 5 Mds MAD. Normes : IFRS S1 et S2 (ISSB). Audit externe du rapport ESG : obligatoire à partir de 2026. Indicateurs obligatoires : émissions GES (scope 1,2,3), gouvernance, diversité. Premiers rapports : exercice 2025, publication avant le 30 avril 2026.",
  },
  {
    id: 'mock-11',
    title: 'Circulaire n°715 relative aux conditions d\'octroi du crédit immobilier et aux ratios d\'endettement des ménages',
    type: 'Circulaire',
    source: 'tax.gov.ma',
    date: '2024-11-25',
    excerpt: "Dans le cadre des mesures macroprudentielles, cette circulaire fixe le taux d'endettement maximum des ménages à 45% de leurs revenus nets pour les crédits immobiliers, et impose un apport personnel minimum de 15% pour les primo-accédants.",
    url: 'https://www.tax.gov.ma/fr/actualites/circulaire-715',
    isPdf: false,
    raw_text: "Circulaire 715 — Crédit immobilier et endettement ménages. Taux d'endettement maximum : 45% revenus nets. Apport personnel minimum primo-accédants : 15%. LTV maximum : 85% (75% pour résidences secondaires). Maturité maximale : 25 ans. Obligation de stress-test à +200bp pour chaque dossier. Entrée en vigueur : 1er mars 2025.",
  },
  {
    id: 'mock-12',
    title: 'Arrêté n°4125-24 fixant les tarifs de rémunération des agents de change et des sociétés de bourse',
    type: 'Arrêté',
    source: 'sgg.gov.ma',
    date: '2024-11-08',
    excerpt: "Cet arrêté révise la grille tarifaire applicable aux intermédiaires boursiers agréés par l'AMMC, introduisant une tarification proportionnelle au volume des transactions et un plafonnement des commissions sur les opérations de marché primaire.",
    url: 'https://www.sgg.gov.ma/BO/bulletin/fr/2024/BO_7460.pdf',
    isPdf: true,
    raw_text: "Arrêté 4125-24 — Tarifs agents de change et sociétés de bourse. Commissions marché secondaire actions : 0,1% à 0,3% selon paliers. Plafond marché primaire : 0,25% du montant souscrit. Frais de garde : 0,02% par an sur actifs sous conservation. Rémunération tenue de marché : fixée par convention avec la Bourse de Casablanca.",
  },
];

/** Sample texts are illustrative: flagged `simulated` and linked to the site root only. */
export const MOCK_REGULATIONS = RAW_SAMPLE_REGULATIONS.map((r) => ({
  ...r,
  simulated: true,
  isPdf: false,
  url: /sgg\.gov\.ma/.test(r.url || '') ? 'https://www.sgg.gov.ma' : 'https://www.tax.gov.ma',
}));

// ─── HTML parsers ─────────────────────────────────────────────────────────────

function detectType(text) {
  const t = text.toLowerCase();
  if (t.includes('dahir'))           return 'Dahir';
  if (t.includes('décret') || t.includes('decret')) return 'Décret';
  if (t.includes('loi'))             return 'Loi';
  if (t.includes('circulaire'))      return 'Circulaire';
  if (t.includes('arrêté') || t.includes('arrete')) return 'Arrêté';
  if (t.includes('note'))            return 'Note de service';
  return 'Texte';
}

function parseTaxGovMa(html) {
  const parser = new DOMParser();
  const doc = parser.parseFromString(html, 'text/html');
  const results = [];

  // Try common article/news selectors used by Drupal/Joomla sites
  const selectors = [
    'article', '.view-content .views-row', '.item-list li',
    '.field-items .field-item', 'h3 a', 'h2 a', '.title a',
  ];

  for (const sel of selectors) {
    const nodes = doc.querySelectorAll(sel);
    if (nodes.length > 2) {
      nodes.forEach((node, i) => {
        const titleEl = node.querySelector('a, h3, h2, .title') || node;
        const title   = titleEl.textContent?.trim();
        const href    = titleEl.tagName === 'A' ? titleEl.getAttribute('href') : titleEl.querySelector('a')?.getAttribute('href');
        const dateEl  = node.querySelector('.date, time, .field-date, [class*="date"]');
        const date    = dateEl?.textContent?.trim() || dateEl?.getAttribute('datetime') || '';
        const excerpt = node.querySelector('p, .summary, .teaser, .body')?.textContent?.trim() || '';

        if (title && title.length > 10) {
          results.push({
            id: `tax-${i}`,
            title,
            type: detectType(title),
            source: 'tax.gov.ma',
            date: normalizeDate(date),
            excerpt: excerpt.slice(0, 300) || title,
            url: href ? (href.startsWith('http') ? href : `https://www.tax.gov.ma${href}`) : 'https://www.tax.gov.ma',
            isPdf: href?.endsWith('.pdf') ?? false,
            raw_text: title + ' ' + excerpt,
          });
        }
      });
      if (results.length > 0) break;
    }
  }

  return results;
}

function parseSggGovMa(html) {
  const parser = new DOMParser();
  const doc = parser.parseFromString(html, 'text/html');
  const results = [];

  // sgg.gov.ma bulletin page — typically table rows or list items
  const rows = doc.querySelectorAll('table tr, .bulletin-item, .list-item, li');

  rows.forEach((row, i) => {
    const links = row.querySelectorAll('a');
    links.forEach((link) => {
      const title = link.textContent?.trim();
      const href  = link.getAttribute('href');
      if (!title || title.length < 10) return;

      const dateEl = row.querySelector('.date, td:first-child, time');
      const date   = dateEl?.textContent?.trim() || '';

      results.push({
        id: `sgg-${i}`,
        title,
        type: detectType(title),
        source: 'sgg.gov.ma',
        date: normalizeDate(date),
        excerpt: title,
        url: href ? (href.startsWith('http') ? href : `https://www.sgg.gov.ma${href}`) : 'https://www.sgg.gov.ma',
        isPdf: href?.toLowerCase().endsWith('.pdf') ?? true,
        raw_text: title,
      });
    });
  });

  return results.slice(0, 20);
}

function normalizeDate(raw) {
  if (!raw) return new Date().toISOString().slice(0, 10);
  // Try to parse common French date formats: "15 mars 2025", "15/03/2025"
  const months = { janvier:1, février:2, mars:3, avril:4, mai:5, juin:6, juillet:7, août:8, septembre:9, octobre:10, novembre:11, décembre:12 };
  const match = raw.match(/(\d{1,2})\s+(\w+)\s+(\d{4})/);
  if (match) {
    const m = months[match[2].toLowerCase()];
    if (m) return `${match[3]}-${String(m).padStart(2,'0')}-${String(match[1]).padStart(2,'0')}`;
  }
  const slashMatch = raw.match(/(\d{2})\/(\d{2})\/(\d{4})/);
  if (slashMatch) return `${slashMatch[3]}-${slashMatch[2]}-${slashMatch[1]}`;
  return new Date().toISOString().slice(0, 10);
}

// ─── Main fetch function ──────────────────────────────────────────────────────

/**
 * @returns {{ regulations: Regulation[], sourceStatus: { tax: string, sgg: string } }}
 */
export async function fetchLatestRegulations() {
  const sourceStatus = { tax: 'loading', sgg: 'loading' };
  let taxRegs = [];
  let sggRegs = [];

  const fetchWithProxy = async (url) => {
    if (!PROXY_URL) throw new Error('No proxy configured');
    const res = await fetch(`${PROXY_URL}${encodeURIComponent(url)}`, {
      headers: { 'x-requested-with': 'XMLHttpRequest' },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return res.text();
  };

  // ── tax.gov.ma ──
  try {
    const html = await fetchWithProxy('https://www.tax.gov.ma/fr/actualites');
    const parsed = parseTaxGovMa(html);
    if (parsed.length >= 2) {
      taxRegs = parsed;
      sourceStatus.tax = 'ok';
    } else {
      throw new Error('Not enough items parsed');
    }
  } catch {
    sourceStatus.tax = PROXY_URL ? 'error' : 'sample';
    taxRegs = MOCK_REGULATIONS.filter((r) => r.source === 'tax.gov.ma');
  }

  // ── sgg.gov.ma ──
  try {
    const html = await fetchWithProxy('https://www.sgg.gov.ma/BulletinOfficiel.aspx');
    const parsed = parseSggGovMa(html);
    if (parsed.length >= 2) {
      sggRegs = parsed;
      sourceStatus.sgg = 'ok';
    } else {
      throw new Error('Not enough items parsed');
    }
  } catch {
    sourceStatus.sgg = PROXY_URL ? 'error' : 'sample';
    sggRegs = MOCK_REGULATIONS.filter((r) => r.source === 'sgg.gov.ma');
  }

  // Merge + sort by date descending
  const all = [...taxRegs, ...sggRegs].sort((a, b) => new Date(b.date) - new Date(a.date));

  return { regulations: all, sourceStatus };
}

// ─── Gemini AI analysis ───────────────────────────────────────────────────────

const SYSTEM_PROMPT = `Tu es un expert en droit des affaires marocain et en analyse financière, spécialisé dans l'impact des textes réglementaires sur les grands groupes financiers marocains.

Analyse le texte réglementaire suivant et retourne UNIQUEMENT un JSON valide (sans markdown, sans backticks) avec cette structure exacte:
{
  "resume": "résumé du texte en 2-3 phrases",
  "type_impact": "Direct | Indirect | Neutre",
  "urgence": "Immédiate | Court terme | Moyen terme | Long terme",
  "entites_impactees": [
    { "entite": "CIH Bank", "impact": "description", "niveau": "élevé|moyen|faible" }
  ],
  "impact_financier": {
    "description": "...",
    "estimation_mdh": null,
    "sens": "positif|négatif|neutre"
  },
  "impact_operationnel": "description des changements opérationnels nécessaires",
  "impact_conformite": "obligations de conformité, délais, sanctions potentielles",
  "risques": [
    { "risque": "...", "probabilite": "haute|moyenne|faible", "detail": "..." }
  ],
  "opportunites": ["opportunité 1", "opportunité 2"],
  "recommandations": [
    {
      "priorite": "Urgente|Haute|Moyenne|Faible",
      "action": "action à entreprendre",
      "responsable": "DSI|DRH|Direction Financière|Direction Juridique|Direction Générale",
      "delai": "délai recommandé",
      "detail": "détail de l'action"
    }
  ],
  "score_impact": 50,
  "score_justification": "..."
}`;

export async function analyzeRegulation(regulation) {
  const data = await postAi('/api/regulation', {
    title: regulation.title,
    type: regulation.type,
    source: regulation.source,
    date: regulation.date,
    text: [regulation.excerpt, regulation.raw_text].filter(Boolean).join('\n\n'),
    groupEntities: groupEntityNames(),
  });
  return { ...data.analysis, generatedBy: `${data.provider} · ${data.model}` };
}
