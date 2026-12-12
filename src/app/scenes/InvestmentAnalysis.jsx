import { useState, useEffect, useRef } from 'react';
import { postAi, groupEntityNames } from '@/services/aiClient';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Upload, FileText, Play, CheckCircle, Loader2,
  Search, BarChart2, TrendingUp, AlertTriangle,
  FileDown, ChevronRight, ExternalLink,
} from 'lucide-react';

// ─── Design tokens — mirrors globals.css CSS variables ────────────────────────
const T = {
  // Surfaces
  canvas:   'rgb(var(--bg-canvas))',
  surface:  'rgb(var(--bg-surface))',
  surface2: 'rgb(var(--bg-surface-2))',
  // Text
  textPrimary:   'rgb(var(--text-primary))',
  textSecondary: 'rgb(var(--text-secondary))',
  textTertiary:  'rgb(var(--text-tertiary))',
  textDisabled:  'rgb(var(--text-disabled))',
  // Accents
  intel:     'rgb(var(--accent-intel))',      // blue  — 46 107 230
  positive:  'rgb(var(--accent-positive))',   // green — 31 138 107
  strategic: 'rgb(var(--accent-strategic))',  // orange— 217 122 44
  critical:  'rgb(var(--accent-critical))',   // red   — 192 57 43
  // Borders
  hairline: 'rgb(var(--border-hairline))',
  // Raw channel values for alpha compositing
  intelRaw:    '46 107 230',
  positiveRaw: '31 138 107',
  strategicRaw:'217 122 44',
  criticalRaw: '192 57 43',
  hairlineRaw: '228 228 222',
  surfaceRaw:  '255 255 255',
};

// Helper — semi-transparent variants
const alpha = (raw, a) => `rgb(${raw} / ${a})`;

// ─── Severity helpers (maps to design system semantic colors) ─────────────────
function probRaw(p) {
  if (p === 'haute')   return T.criticalRaw;
  if (p === 'moyenne') return T.strategicRaw;
  return T.positiveRaw;
}
function probColor(p) {
  if (p === 'haute')   return T.critical;
  if (p === 'moyenne') return T.strategic;
  return T.positive;
}
function niveauRaw(n) {
  if (n === 'élevé') return T.criticalRaw;
  if (n === 'moyen') return T.strategicRaw;
  return T.positiveRaw;
}
function niveauColor(n) {
  if (n === 'élevé') return T.critical;
  if (n === 'moyen') return T.strategic;
  return T.positive;
}
function scoreColor(s) {
  if (s >= 70) return T.positive;
  if (s >= 50) return T.strategic;
  return T.critical;
}
function scoreRaw(s) {
  if (s >= 70) return T.positiveRaw;
  if (s >= 50) return T.strategicRaw;
  return T.criticalRaw;
}
function recColor(r) {
  if (r === 'Attractif')  return T.positive;
  if (r === 'Neutre')     return T.strategic;
  return T.critical;
}
function recRaw(r) {
  if (r === 'Attractif')  return T.positiveRaw;
  if (r === 'Neutre')     return T.strategicRaw;
  return T.criticalRaw;
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function Badge({ label, colorRaw }) {
  return (
    <span style={{
      display: 'inline-block',
      padding: '2px 10px',
      borderRadius: 99,
      fontSize: 11,
      fontWeight: 600,
      color: `rgb(${colorRaw})`,
      background: alpha(colorRaw, 0.1),
      border: `1px solid ${alpha(colorRaw, 0.3)}`,
      letterSpacing: '0.03em',
    }}>
      {label}
    </span>
  );
}

function SectionCard({ children, style }) {
  return (
    <div style={{
      background: T.surface,
      border: `1px solid ${T.hairline}`,
      borderRadius: 14,
      padding: '22px 24px',
      marginBottom: 18,
      boxShadow: '0 1px 2px rgba(20,22,28,0.04), 0 8px 24px -12px rgba(20,22,28,0.07)',
      ...style,
    }}>
      {children}
    </div>
  );
}

function CardHeader({ icon: Icon, title, colorRaw }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 18 }}>
      <div style={{
        width: 32, height: 32, borderRadius: 8,
        background: alpha(colorRaw || T.intelRaw, 0.1),
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <Icon size={16} color={`rgb(${colorRaw || T.intelRaw})`} />
      </div>
      <span style={{ fontSize: 15, fontWeight: 700, color: T.textPrimary }}>{title}</span>
    </div>
  );
}

function Label({ children }) {
  return (
    <div style={{
      fontSize: 10,
      color: T.textTertiary,
      textTransform: 'uppercase',
      letterSpacing: '0.08em',
      marginBottom: 4,
    }}>
      {children}
    </div>
  );
}

function MetricTile({ label, value, sub, accentRaw }) {
  const raw = accentRaw || T.intelRaw;
  return (
    <div style={{
      flex: 1,
      background: T.surface2,
      border: `1px solid ${T.hairline}`,
      borderRadius: 10,
      padding: '14px 16px',
    }}>
      <Label>{label}</Label>
      <div style={{ fontSize: 20, fontWeight: 700, color: `rgb(${raw})`, fontVariantNumeric: 'tabular-nums' }}>{value}</div>
      {sub && <div style={{ fontSize: 11, color: T.textTertiary, marginTop: 2 }}>{sub}</div>}
    </div>
  );
}

function Divider({ label }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, margin: '20px 0 14px' }}>
      <div style={{ flex: 1, height: 1, background: T.hairline }} />
      {label && <span style={{ fontSize: 10, color: T.textTertiary, textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 600 }}>{label}</span>}
      <div style={{ flex: 1, height: 1, background: T.hairline }} />
    </div>
  );
}

function RisksTable({ risks, showImpact }) {
  const cols = ['Risque', 'Probabilité', showImpact && 'Impact (MMDH)', 'Mitigation / Détail'].filter(Boolean);
  return (
    <div style={{ overflowX: 'auto', border: `1px solid ${T.hairline}`, borderRadius: 10, overflow: 'hidden' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12 }}>
        <thead>
          <tr style={{ background: T.surface2 }}>
            {cols.map(h => (
              <th key={h} style={{ textAlign: 'left', padding: '9px 12px', color: T.textTertiary, fontWeight: 600, fontSize: 10, textTransform: 'uppercase', letterSpacing: '0.06em', borderBottom: `1px solid ${T.hairline}` }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {risks.map((r, i) => (
            <tr key={i} style={{ borderBottom: i < risks.length - 1 ? `1px solid ${T.hairline}` : 'none', background: i % 2 === 0 ? T.surface : T.surface2 }}>
              <td style={{ padding: '10px 12px', color: T.textPrimary, fontWeight: 500 }}>{r.risque}</td>
              <td style={{ padding: '10px 12px' }}>
                <Badge label={r.probabilite} colorRaw={probRaw(r.probabilite)} />
              </td>
              {showImpact && <td style={{ padding: '10px 12px', color: `rgb(${T.intelRaw})`, fontWeight: 600, fontVariantNumeric: 'tabular-nums' }}>{typeof r.impactMMDH === 'number' ? (typeof r.impactMMDH === 'number' ? r.impactMMDH.toFixed(2) : 'N/D') : 'N/D'}</td>}
              <td style={{ padding: '10px 12px', color: T.textSecondary, fontSize: 11 }}>{r.mitigation || r.detail}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ─── Circular score widget ────────────────────────────────────────────────────
function ScoreCircle({ score }) {
  const r = 54;
  const circ = 2 * Math.PI * r;
  const dash = (score / 100) * circ;
  const raw = scoreRaw(score);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <svg width={132} height={132} viewBox="0 0 132 132">
        <circle cx={66} cy={66} r={r} fill="none" stroke={T.hairline} strokeWidth={9} />
        <circle
          cx={66} cy={66} r={r} fill="none"
          stroke={`rgb(${raw})`} strokeWidth={9}
          strokeDasharray={`${dash} ${circ}`}
          strokeLinecap="round"
          transform="rotate(-90 66 66)"
          style={{ transition: 'stroke-dasharray 1.2s cubic-bezier(0.22,1,0.36,1)' }}
        />
        <text x={66} y={61} textAnchor="middle" fill={`rgb(${raw})`} fontSize={26} fontWeight={700} fontFamily="Inter,sans-serif">{score}</text>
        <text x={66} y={79} textAnchor="middle" fill={T.textTertiary} fontSize={11} fontFamily="Inter,sans-serif">/100</text>
      </svg>
    </div>
  );
}

// ─── Sub-score grid ───────────────────────────────────────────────────────────
function SubScores({ s }) {
  const items = [
    { label: 'Attractivité financière', val: s.attractiviteFinanciere, max: 25 },
    { label: 'Risque global',           val: s.risqueGlobal,           max: 25 },
    { label: 'Alignement stratégique',  val: s.alignementStrategique,  max: 25 },
    { label: 'Contexte macro',          val: s.contexteMacro,          max: 25 },
  ];
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginTop: 16 }}>
      {items.map(({ label, val, max }) => {
        const pct = (val / max) * 100;
        const raw = scoreRaw(pct);
        return (
          <div key={label} style={{ background: T.surface2, border: `1px solid ${T.hairline}`, borderRadius: 10, padding: '12px 14px' }}>
            <Label>{label}</Label>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ flex: 1, height: 4, background: T.hairline, borderRadius: 99, overflow: 'hidden' }}>
                <div style={{ height: '100%', width: `${pct}%`, background: `rgb(${raw})`, borderRadius: 99, transition: 'width 1s' }} />
              </div>
              <span style={{ fontSize: 13, fontWeight: 700, color: `rgb(${raw})`, minWidth: 36, textAlign: 'right' }}>
                {val}<span style={{ fontSize: 10, color: T.textTertiary, fontWeight: 400 }}>/{max}</span>
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ─── Agent animation terminal ─────────────────────────────────────────────────
function AgentTerminal({ onDone }) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const t1 = setTimeout(() => setStep(1), 3000);
    const t2 = setTimeout(() => setStep(2), 3400);
    const t3 = setTimeout(() => setStep(3), 6400);
    const t4 = setTimeout(() => onDone(), 6800);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); clearTimeout(t4); };
  }, [onDone]);

  const steps = [
    {
      agent: 'Agent Recherche',
      msg: 'scanning sector data, regulatory context, market players...',
      done: step >= 1,
      active: step === 0,
    },
    {
      agent: 'Agent Analyse',
      msg: 'modeling balance sheet impact, ROI, synergies, risk concentration...',
      done: step >= 3,
      active: step === 2,
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      style={{
        background: 'rgb(20 22 28)',
        border: `1px solid rgb(40 44 56)`,
        borderRadius: 14,
        padding: '20px 24px',
        fontFamily: 'JetBrains Mono, ui-monospace, monospace',
        marginBottom: 24,
      }}
    >
      {/* Terminal dots */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 18 }}>
        {[T.critical, T.strategic, T.positive].map(c => (
          <div key={c} style={{ width: 10, height: 10, borderRadius: '50%', background: c }} />
        ))}
        <span style={{ marginLeft: 8, fontSize: 11, color: 'rgb(100 116 139)' }}>sovereign-mind — analyse pipeline</span>
      </div>

      {steps.map(({ agent, msg, done, active }, i) => (
        <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 12, marginBottom: 14, opacity: (step < i * 2) ? 0.35 : 1, transition: 'opacity 0.4s' }}>
          <div style={{ paddingTop: 2 }}>
            {done
              ? <CheckCircle size={16} color={T.positive} />
              : active
                ? <Loader2 size={16} color={T.intel} style={{ animation: 'spin 1s linear infinite' }} />
                : <div style={{ width: 16, height: 16, borderRadius: '50%', border: '2px solid rgb(60 70 90)' }} />
            }
          </div>
          <div>
            <span style={{ color: done ? T.positive : active ? T.intel : 'rgb(100 116 139)', fontWeight: 600, fontSize: 12 }}>
              {agent}
            </span>
            <span style={{ color: 'rgb(100 116 139)', fontSize: 12 }}> — </span>
            <span style={{ color: 'rgb(148 163 184)', fontSize: 12 }}>
              {msg}
              {active && <TypingCursor />}
            </span>
          </div>
        </div>
      ))}
    </motion.div>
  );
}

function TypingCursor() {
  return (
    <span style={{
      display: 'inline-block',
      width: 7,
      height: 13,
      background: T.intel,
      marginLeft: 4,
      verticalAlign: 'middle',
      animation: 'blink 0.9s step-end infinite',
    }} />
  );
}

// ─── PDF generation ───────────────────────────────────────────────────────────
async function generatePDF(a1, a2) {
  const { default: jsPDF } = await import('jspdf');
  const { default: autoTable } = await import('jspdf-autotable');

  const doc = new jsPDF({ orientation: 'p', unit: 'mm', format: 'a4' });
  const W = doc.internal.pageSize.getWidth();
  // Design system intel blue
  const headerColor = [46, 107, 230];
  const textColor   = [20, 22, 28];
  const mutedColor  = [138, 143, 156];

  // ── Cover ──
  doc.setFillColor(...headerColor);
  doc.rect(0, 0, W, 52, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(20);
  doc.setFont('helvetica', 'bold');
  doc.text("Rapport d'Analyse d'Investissement", 14, 24);
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.text(`Généré le : ${new Date().toLocaleDateString('fr-FR', { day:'2-digit', month:'long', year:'numeric' })}`, 14, 34);
  doc.text(`Secteur : ${a1.secteur}`, 14, 42);
  doc.setFontSize(8);
  doc.text('Analyse générée par IA a partir du document fourni - a verifier', 14, 48.5);
  doc.setFontSize(10);

  // Recommendation badge
  const recRGB = a2.recommandation === 'Attractif' ? [31,138,107] : a2.recommandation === 'Neutre' ? [217,122,44] : [192,57,43];
  doc.setFillColor(...recRGB);
  doc.roundedRect(W - 58, 38, 44, 10, 3, 3, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(10);
  doc.setFont('helvetica', 'bold');
  doc.text(a2.recommandation, W - 36, 44.5, { align: 'center' });

  doc.setTextColor(...textColor);
  let y = 62;

  const divider = (title) => {
    if (y > 252) { doc.addPage(); y = 18; }
    doc.setFillColor(...headerColor);
    doc.rect(0, y, W, 9, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(10);
    doc.setFont('helvetica', 'bold');
    doc.text(title, 14, y + 6.2);
    doc.setTextColor(...textColor);
    y += 14;
  };

  const addText = (text, opts = {}) => {
    const lines = doc.splitTextToSize(text, W - 28);
    doc.setFontSize(opts.size || 10);
    doc.setFont('helvetica', opts.bold ? 'bold' : 'normal');
    doc.setTextColor(...(opts.color || textColor));
    if (y + lines.length * 5 > 282) { doc.addPage(); y = 18; }
    doc.text(lines, 14, y);
    y += lines.length * 5 + (opts.after || 3);
  };

  // ── Section 1: Agent Recherche ──
  divider('Section 1 — Agent Recherche');
  addText('Profil sectoriel', { bold: true, size: 11 });
  addText(a1.profil, { after: 5 });
  addText(`Taille du marché : ${a1.tailleMarcheGMDH} GMMDH   |   Croissance annuelle : ${a1.croissanceAnnuellePct} %`, { bold: true });
  addText(`CA estimé : ${a1.donneesFinancieres.caEstimeMDH} MDH   |   Rentabilité : ${a1.donneesFinancieres.rentabilitePct} %   |   Endettement moyen : ${a1.donneesFinancieres.endettementMoyenPct} %`, { after: 5 });
  addText('Acteurs principaux', { bold: true });
  addText(a1.acteursPrincipaux.join('  ·  '), { after: 5 });

  addText('Tableau des risques', { bold: true, size: 11 });
  autoTable(doc, {
    startY: y,
    head: [['Risque', 'Probabilité', 'Détail']],
    body: a1.risques.map(r => [r.risque, r.probabilite.toUpperCase(), r.detail]),
    theme: 'grid',
    headStyles: { fillColor: headerColor, fontSize: 9 },
    bodyStyles: { fontSize: 8.5, textColor },
    columnStyles: { 1: { cellWidth: 24 }, 2: { cellWidth: 80 } },
    margin: { left: 14, right: 14 },
  });
  y = doc.lastAutoTable.finalY + 6;

  addText('Opportunités', { bold: true, size: 11 });
  a1.opportunites.forEach(o => { addText(`• ${o}`, { after: 1 }); });
  y += 2;

  addText('Contexte réglementaire', { bold: true, size: 11, after: 2 });
  addText(a1.contexteReglementaire, { after: 4 });
  addText('Perspectives 3 ans', { bold: true, size: 11, after: 2 });
  addText(a1.perspectives3ans, { after: 4 });
  addText('Sources', { bold: true, size: 10 });
  a1.sources.forEach(s => { addText(`• ${s.label} — ${s.url}`, { after: 1, size: 9, color: headerColor }); });

  // ── Section 2: Agent Analyse ──
  doc.addPage(); y = 18;
  divider('Section 2 — Agent Analyse');

  const scoreC = a2.score.total >= 70 ? [31,138,107] : a2.score.total >= 50 ? [217,122,44] : [192,57,43];
  addText(`Score global : ${a2.score.total}/100`, { bold: true, size: 13, color: scoreC });
  addText(a2.score.justification, { after: 5 });
  const ss = a2.score.sousScores;
  addText(`Attractivité financière: ${ss.attractiviteFinanciere}/25   Risque global: ${ss.risqueGlobal}/25   Alignement stratégique: ${ss.alignementStrategique}/25   Contexte macro: ${ss.contexteMacro}/25`, { size: 9, after: 6 });

  addText('Impact Bilan', { bold: true, size: 11 });
  const ib = a2.impactBilan;
  addText(`Bilan avant: ${ib.bilanAvantGMDH} GMMDH   →   Bilan après: ${ib.bilanApresGMDH} GMMDH   (Variation: +${ib.variationPct} %)`, { after: 2 });
  addText(`Ratio dette avant: ${ib.ratioDetteAvantPct} %   →   Ratio dette après: ${ib.ratioDetteApresPct} %`, { after: 5 });

  addText('Impact Rentabilité', { bold: true, size: 11 });
  const ir = a2.impactRentabilite;
  addText(`Retour annuel estimé: ${ir.retourAnnuelMDH} MDH   |   ROI: ${ir.roiPct} %   |   Payback: ${ir.paybackAns} ans`, { after: 5 });

  addText('Risques', { bold: true, size: 11 });
  autoTable(doc, {
    startY: y,
    head: [['Risque', 'Probabilité', 'Impact (MMDH)', 'Mitigation']],
    body: a2.risques.map(r => [r.risque, r.probabilite.toUpperCase(), (typeof r.impactMMDH === 'number' ? r.impactMMDH.toFixed(2) : 'N/D'), r.mitigation]),
    theme: 'grid',
    headStyles: { fillColor: headerColor, fontSize: 9 },
    bodyStyles: { fontSize: 8.5, textColor },
    margin: { left: 14, right: 14 },
  });
  y = doc.lastAutoTable.finalY + 6;

  addText('Synergies CDG', { bold: true, size: 11 });
  autoTable(doc, {
    startY: y,
    head: [['Entité CDG', 'Synergie', 'Valeur (MDH)']],
    body: a2.synergiesCDG.map(s => [s.entite, s.synergie, s.valeurMDH]),
    theme: 'grid',
    headStyles: { fillColor: headerColor, fontSize: 9 },
    bodyStyles: { fontSize: 8.5, textColor },
    margin: { left: 14, right: 14 },
  });
  y = doc.lastAutoTable.finalY + 6;

  addText('Concentrations de risque', { bold: true, size: 11 });
  autoTable(doc, {
    startY: y,
    head: [['Type', 'Description', 'Niveau']],
    body: a2.concentrationsRisque.map(c => [c.type, c.description, c.niveau.toUpperCase()]),
    theme: 'grid',
    headStyles: { fillColor: headerColor, fontSize: 9 },
    bodyStyles: { fontSize: 8.5, textColor },
    margin: { left: 14, right: 14 },
  });

  doc.save('rapport-analyse-investissement.pdf');
}

// ─── Main component ───────────────────────────────────────────────────────────
export function InvestmentAnalysis() {
  const [file, setFile]         = useState(null);
  const [dragging, setDragging] = useState(false);
  const [phase, setPhase]       = useState('idle'); // idle | animating | results | error
  const [result, setResult]     = useState(null);
  const [error, setError]       = useState('');
  const [animDone, setAnimDone] = useState(false);
  const [meta, setMeta]         = useState('');
  const fileInputRef            = useRef(null);
  const A1 = result?.agent1;
  const A2 = result?.agent2;

  // Show results once both the animation and the AI response are ready.
  useEffect(() => {
    if (phase === 'animating' && animDone && result) setPhase('results');
  }, [phase, animDone, result]);

  const handleFile = (f) => {
    if (!f) return;
    const name = f.name.toLowerCase();
    const ok = f.type === 'application/pdf' || name.endsWith('.pdf') || name.endsWith('.csv') || name.endsWith('.txt');
    if (!ok) { setError('Format non pris en charge : utilisez PDF, CSV ou TXT (exportez Excel en CSV).'); setPhase('error'); return; }
    if (f.size > 4 * 1024 * 1024) { setError('Fichier trop volumineux (4 Mo maximum).'); setPhase('error'); return; }
    setError(''); setPhase('idle'); setFile(f);
  };

  const readFile = (f) => new Promise((resolve, reject) => {
    const r = new FileReader();
    const isPdf = f.type === 'application/pdf' || f.name.toLowerCase().endsWith('.pdf');
    r.onerror = () => reject(new Error('Lecture du fichier impossible'));
    r.onload = () => resolve(isPdf
      ? { encoding: 'base64', mimeType: 'application/pdf', data: String(r.result).split(',')[1] }
      : { encoding: 'text', mimeType: 'text/plain', data: String(r.result) });
    if (isPdf) r.readAsDataURL(f); else r.readAsText(f);
  });

  const launch = async () => {
    if (!file) return;
    setPhase('animating'); setAnimDone(false); setResult(null); setError('');
    try {
      const payload = await readFile(file);
      const data = await postAi('/api/investment', { ...payload, fileName: file.name, language: 'fr', groupEntities: groupEntityNames() });
      setMeta(`${data.provider} · ${data.model}`);
      setResult(data);
    } catch (e) {
      setError(e.message); setPhase('error');
    }
  };

  const handleDrop = (e) => {
    e.preventDefault(); setDragging(false);
    handleFile(e.dataTransfer.files[0]);
  };

  return (
    <div style={{
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      minHeight: 0,
      background: T.canvas,
      color: T.textPrimary,
      fontFamily: 'Inter, ui-sans-serif, system-ui, sans-serif',
    }}>
      <style>{`
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
        @keyframes spin   { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
      `}</style>

      {/* ── Page header ── */}
      <div style={{
        padding: '15px 28px 13px',
        borderBottom: `1px solid ${T.hairline}`,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        background: T.surface,
        boxShadow: '0 1px 2px rgba(20,22,28,0.04)',
      }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 30, height: 30, borderRadius: 8, background: alpha(T.intelRaw, 0.1), display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <BarChart2 size={15} color={T.intel} />
            </div>
            <span style={{ fontSize: 15, fontWeight: 700, color: T.textPrimary }}>Analyse d'investissement par IA</span>
          </div>
          <p style={{ fontSize: 11, color: T.textTertiary, marginTop: 4, marginLeft: 40 }}>
            Déposez un dossier (PDF, CSV, TXT) · analyse par un modèle d’IA
          </p>
        </div>
        {phase === 'results' && (
          <motion.button
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            onClick={() => generatePDF(A1, A2)}
            style={{
              display: 'flex', alignItems: 'center', gap: 8,
              padding: '8px 16px', borderRadius: 8,
              background: alpha(T.intelRaw, 0.08),
              border: `1px solid ${alpha(T.intelRaw, 0.25)}`,
              color: T.intel, fontWeight: 600, fontSize: 13, cursor: 'pointer',
            }}
          >
            <FileDown size={14} />
            Générer le rapport PDF
          </motion.button>
        )}
      </div>

      <div role="note" style={{ padding: '8px 28px', background: alpha(T.strategicRaw, 0.08), borderBottom: `1px solid ${T.hairline}`, fontSize: 11.5, color: T.textSecondary }}>
        Analyse générée par un modèle d’IA à partir du document déposé (envoyé au serveur de l’application puis au fournisseur d’IA). Résultat indicatif : à vérifier, ne constitue pas un avis d’investissement.</div>

      {/* ── Scrollable body ── */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '24px 28px' }}>

        {/* Upload row */}
        {phase !== 'results' && (
          <div style={{ display: 'flex', gap: 14, alignItems: 'stretch', marginBottom: 24 }}>
            {/* Drop zone */}
            <div
              onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
              onDragLeave={() => setDragging(false)}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              style={{
                flex: 1,
                border: `2px dashed ${dragging ? T.intel : file ? T.positive : T.hairline}`,
                borderRadius: 12,
                padding: '28px 20px',
                display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer',
                background: dragging ? alpha(T.intelRaw, 0.04) : file ? alpha(T.positiveRaw, 0.04) : T.surface,
                transition: 'all 0.2s',
                minHeight: 110,
              }}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf,.csv,.txt"
                style={{ display: 'none' }}
                onChange={(e) => handleFile(e.target.files[0])}
              />
              {file ? (
                <>
                  <FileText size={26} color={T.positive} style={{ marginBottom: 8 }} />
                  <span style={{ fontSize: 13, color: T.positive, fontWeight: 600 }}>{file.name}</span>
                  <span style={{ fontSize: 11, color: T.textTertiary, marginTop: 4 }}>
                    {(file.size / 1024).toFixed(0)} Ko — cliquer pour changer
                  </span>
                </>
              ) : (
                <>
                  <Upload size={26} color={T.textTertiary} style={{ marginBottom: 10 }} />
                  <span style={{ fontSize: 13, color: T.textSecondary }}>Glissez votre dossier ici</span>
                  <span style={{ fontSize: 11, color: T.textTertiary, marginTop: 4 }}>PDF, CSV ou TXT (4 Mo max)</span>
                </>
              )}
            </div>

            {/* Analyse button */}
            <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <button
                onClick={launch}
                disabled={!file || phase === 'animating'}
                style={{
                  display: 'flex', alignItems: 'center', gap: 10,
                  padding: '13px 26px', borderRadius: 10,
                  background: file ? T.intel : T.surface2,
                  border: `1px solid ${file ? T.intel : T.hairline}`,
                  color: file ? '#fff' : T.textTertiary,
                  fontWeight: 700, fontSize: 14, cursor: file ? 'pointer' : 'not-allowed',
                  opacity: file ? 1 : 0.7,
                  transition: 'all 0.2s',
                  whiteSpace: 'nowrap',
                  boxShadow: file ? `0 4px 14px ${alpha(T.intelRaw, 0.25)}` : 'none',
                }}
              >
                <Play size={15} fill={file ? '#fff' : 'none'} />
                Lancer l'analyse
              </button>
            </div>
          </div>
        )}

        {phase === 'error' && (
          <div role="alert" style={{ padding: '12px 16px', borderRadius: 10, background: alpha(T.criticalRaw, 0.08), border: `1px solid ${alpha(T.criticalRaw, 0.3)}`, color: T.critical, fontSize: 13 }}>
            {error || 'Une erreur est survenue.'}
          </div>
        )}

        {/* Agent animation */}
        <AnimatePresence>
          {phase === 'animating' && (
            <AgentTerminal onDone={() => setAnimDone(true)} />
          )}
        </AnimatePresence>

        {/* Results */}
        <AnimatePresence>
          {phase === 'results' && A1 && A2 && (
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* ──────────── Agent 1: Recherche ──────────── */}
              <SectionCard>
                <CardHeader icon={Search} title="Agent Recherche" colorRaw={T.intelRaw} />

                <div style={{ marginBottom: 16 }}>
                  <div style={{ fontSize: 14, fontWeight: 700, color: T.intel, marginBottom: 6 }}>
                    {A1.secteur}
                  </div>
                  <p style={{ fontSize: 13, color: T.textSecondary, lineHeight: 1.7 }}>{A1.profil}</p>
                </div>

                <div style={{ display: 'flex', gap: 12, marginBottom: 20 }}>
                  <MetricTile label="Taille du marché" value={`${A1.tailleMarcheGMDH ?? 'N/D'} GMMDH`} accentRaw={T.intelRaw} />
                  <MetricTile label="Croissance annuelle" value={`${A1.croissanceAnnuellePct ?? 'N/A'} %`} accentRaw={T.intelRaw} />
                </div>

                {/* Players */}
                <div style={{ marginBottom: 20 }}>
                  <Label>Acteurs principaux</Label>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 6 }}>
                    {A1.acteursPrincipaux.map(p => (
                      <span key={p} style={{
                        padding: '4px 12px', borderRadius: 99, fontSize: 11.5, fontWeight: 600,
                        background: alpha(T.intelRaw, 0.08),
                        color: T.intel,
                        border: `1px solid ${alpha(T.intelRaw, 0.2)}`,
                      }}>{p}</span>
                    ))}
                  </div>
                </div>

                {/* Financial row */}
                <div style={{ display: 'flex', gap: 12, marginBottom: 20 }}>
                  <MetricTile label="CA estimé" value={`${A1.donneesFinancieres.caEstimeMDH ?? 'N/D'} MDH`} accentRaw={T.intelRaw} />
                  <MetricTile label="Rentabilité" value={`${A1.donneesFinancieres.rentabilitePct ?? 'N/D'} %`} accentRaw={T.positiveRaw} />
                  <MetricTile label="Endettement moy." value={`${A1.donneesFinancieres.endettementMoyenPct ?? 'N/D'} %`} accentRaw={T.strategicRaw} />
                </div>

                <Divider label="Risques identifiés" />
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 10 }}>
                  <AlertTriangle size={13} color={T.strategic} />
                  <span style={{ fontSize: 12, fontWeight: 600, color: T.textPrimary }}>Risques</span>
                </div>
                <div style={{ marginBottom: 20 }}>
                  <RisksTable risks={A1.risques} showImpact={false} />
                </div>

                <Divider label="Opportunités" />
                <div style={{ marginBottom: 6, display: 'flex', alignItems: 'center', gap: 6 }}>
                  <TrendingUp size={13} color={T.positive} />
                  <span style={{ fontSize: 12, fontWeight: 600, color: T.textPrimary }}>Opportunités</span>
                </div>
                <ul style={{ margin: 0, padding: 0, listStyle: 'none', marginBottom: 20 }}>
                  {A1.opportunites.map((o, i) => (
                    <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 8, padding: '6px 0', borderBottom: `1px solid ${T.hairline}`, fontSize: 13, color: T.textSecondary }}>
                      <ChevronRight size={13} color={T.intel} style={{ marginTop: 3, flexShrink: 0 }} /> {o}
                    </li>
                  ))}
                </ul>

                <Divider />
                <div style={{ marginBottom: 14 }}>
                  <div style={{ fontSize: 12, fontWeight: 700, color: T.textPrimary, marginBottom: 6 }}>Contexte réglementaire</div>
                  <p style={{ fontSize: 12.5, color: T.textSecondary, lineHeight: 1.65 }}>{A1.contexteReglementaire}</p>
                </div>

                <div style={{ marginBottom: 18 }}>
                  <div style={{ fontSize: 12, fontWeight: 700, color: T.textPrimary, marginBottom: 6 }}>Perspectives 3 ans</div>
                  <p style={{ fontSize: 12.5, color: T.textSecondary, lineHeight: 1.65 }}>{A1.perspectives3ans}</p>
                </div>

                {/* Sources */}
                <div style={{ borderTop: `1px solid ${T.hairline}`, paddingTop: 14 }}>
                  <Label>Sources</Label>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 8 }}>
                    {A1.sources.map((s, i) => (
                      <a key={i} href={s.url} target="_blank" rel="noopener noreferrer"
                        style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: 11.5, color: T.intel, textDecoration: 'none', background: alpha(T.intelRaw, 0.07), padding: '4px 10px', borderRadius: 6, border: `1px solid ${alpha(T.intelRaw, 0.2)}` }}>
                        <ExternalLink size={10} /> {s.label}
                      </a>
                    ))}
                  </div>
                </div>
              </SectionCard>

              {/* ──────────── Agent 2: Analyse ──────────── */}
              <SectionCard>
                {/* Use strategic (orange) for the Analyse agent header */}
                <CardHeader icon={BarChart2} title="Agent Analyse" colorRaw={T.strategicRaw} />

                {/* Score + recommendation */}
                <div style={{ display: 'flex', gap: 28, alignItems: 'flex-start', marginBottom: 24, flexWrap: 'wrap' }}>
                  <div style={{ flex: '0 0 auto' }}>
                    <ScoreCircle score={A2.score.total} />
                    <p style={{ fontSize: 12, color: T.textSecondary, marginTop: 10, maxWidth: 200, lineHeight: 1.6 }}>
                      {A2.score.justification}
                    </p>
                  </div>
                  <div style={{ flex: 1, minWidth: 240 }}>
                    <Label>Recommandation</Label>
                    <div style={{
                      display: 'inline-flex', alignItems: 'center', gap: 8,
                      padding: '10px 20px', borderRadius: 10, marginTop: 6,
                      background: alpha(recRaw(A2.recommandation), 0.1),
                      border: `2px solid ${alpha(recRaw(A2.recommandation), 0.35)}`,
                      color: recColor(A2.recommandation),
                      fontSize: 18, fontWeight: 800,
                    }}>
                      {A2.recommandation}
                    </div>
                    <SubScores s={A2.score.sousScores} />
                  </div>
                </div>

                <Divider label="Impact Bilan" />
                <div style={{ display: 'flex', gap: 12, marginBottom: 20 }}>
                  <MetricTile label="Bilan avant" value={`${A2.impactBilan.bilanAvantGMDH ?? 'N/D'} GMMDH`} accentRaw={T.intelRaw} />
                  <MetricTile label="Bilan après" value={`${A2.impactBilan.bilanApresGMDH ?? 'N/D'} GMMDH`} sub={A2.impactBilan.variationPct == null ? undefined : `${A2.impactBilan.variationPct > 0 ? '+' : ''}${A2.impactBilan.variationPct} %`} accentRaw={T.positiveRaw} />
                  <MetricTile label="Dette avant → après" value={`${A2.impactBilan.ratioDetteAvantPct ?? 'N/D'} → ${A2.impactBilan.ratioDetteApresPct ?? 'N/D'} %`} accentRaw={T.strategicRaw} />
                </div>

                <Divider label="Impact Rentabilité" />
                <div style={{ display: 'flex', gap: 12, marginBottom: 20 }}>
                  <MetricTile label="Retour annuel estimé" value={`${A2.impactRentabilite.retourAnnuelMDH ?? 'N/D'} MDH`} accentRaw={T.positiveRaw} />
                  <MetricTile label="ROI" value={`${A2.impactRentabilite.roiPct ?? 'N/D'} %`} accentRaw={T.intelRaw} />
                  <MetricTile label="Payback" value={`${A2.impactRentabilite.paybackAns ?? 'N/D'} ans`} accentRaw={T.strategicRaw} />
                </div>

                <Divider label="Risques" />
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 10 }}>
                  <AlertTriangle size={13} color={T.strategic} />
                  <span style={{ fontSize: 12, fontWeight: 600, color: T.textPrimary }}>Risques</span>
                </div>
                <div style={{ marginBottom: 20 }}>
                  <RisksTable risks={A2.risques} showImpact={true} />
                </div>

                <Divider label="Synergies CDG" />
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 12, marginBottom: 20 }}>
                  {A2.synergiesCDG.map((s, i) => (
                    <div key={i} style={{ background: T.surface2, border: `1px solid ${T.hairline}`, borderRadius: 10, padding: '14px 16px' }}>
                      <div style={{ fontSize: 11, fontWeight: 700, color: T.intel, marginBottom: 4 }}>{s.entite}</div>
                      <div style={{ fontSize: 12, color: T.textSecondary, lineHeight: 1.55, marginBottom: 10 }}>{s.synergie}</div>
                      <div style={{ fontSize: 15, fontWeight: 700, color: T.positive }}>
                        {s.valeurMDH} <span style={{ fontSize: 10, fontWeight: 400, color: T.textTertiary }}>MDH</span>
                      </div>
                    </div>
                  ))}
                </div>

                <Divider label="Concentrations de risque" />
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {A2.concentrationsRisque.map((c, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 14, background: T.surface2, border: `1px solid ${T.hairline}`, borderRadius: 9, padding: '12px 16px' }}>
                      <div style={{ minWidth: 100 }}>
                        <Label>Type</Label>
                        <div style={{ fontSize: 12, fontWeight: 600, color: T.textPrimary }}>{c.type}</div>
                      </div>
                      <div style={{ flex: 1, fontSize: 12, color: T.textSecondary }}>{c.description}</div>
                      <Badge label={c.niveau} colorRaw={niveauRaw(c.niveau)} />
                    </div>
                  ))}
                </div>
              </SectionCard>

              {/* Bottom PDF button */}
              <div style={{ display: 'flex', justifyContent: 'center', padding: '8px 0 32px' }}>
                <button
                  onClick={() => generatePDF(A1, A2)}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 10,
                    padding: '12px 30px', borderRadius: 10,
                    background: T.intel,
                    border: `1px solid ${T.intel}`,
                    color: '#fff', fontWeight: 700, fontSize: 14, cursor: 'pointer',
                    boxShadow: `0 4px 16px ${alpha(T.intelRaw, 0.28)}`,
                  }}
                >
                  <FileDown size={16} />
                  Télécharger le rapport PDF complet
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
