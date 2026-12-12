import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Scale, RefreshCw, Search, FileText, ExternalLink,
  Zap, CheckCircle, Loader2, Download,
  TrendingUp, TrendingDown, Minus, AlertTriangle,
  FileDown, ChevronRight, X,
} from 'lucide-react';
import { fetchLatestRegulations, analyzeRegulation } from '@/services/regulatoryService';

// ─── Design tokens ────────────────────────────────────────────────────────────
const T = {
  canvas:        'rgb(var(--bg-canvas))',
  surface:       'rgb(var(--bg-surface))',
  surface2:      'rgb(var(--bg-surface-2))',
  textPrimary:   'rgb(var(--text-primary))',
  textSecondary: 'rgb(var(--text-secondary))',
  textTertiary:  'rgb(var(--text-tertiary))',
  textDisabled:  'rgb(var(--text-disabled))',
  intel:         'rgb(var(--accent-intel))',
  positive:      'rgb(var(--accent-positive))',
  strategic:     'rgb(var(--accent-strategic))',
  critical:      'rgb(var(--accent-critical))',
  hairline:      'rgb(var(--border-hairline))',
  intelRaw:      '46 107 230',
  positiveRaw:   '31 138 107',
  strategicRaw:  '217 122 44',
  criticalRaw:   '192 57 43',
  hairlineRaw:   '228 228 222',
};
const alpha = (raw, a) => `rgb(${raw} / ${a})`;

// ─── Type badge config ────────────────────────────────────────────────────────
const TYPE_CONFIG = {
  'Loi':            { bg: alpha('103 58 183', 0.12), color: 'rgb(103 58 183)', border: alpha('103 58 183', 0.3) },
  'Décret':         { bg: alpha(T.intelRaw, 0.12),   color: T.intel,           border: alpha(T.intelRaw, 0.3)   },
  'Circulaire':     { bg: alpha(T.strategicRaw, 0.12), color: T.strategic,     border: alpha(T.strategicRaw, 0.3) },
  'Dahir':          { bg: alpha('140 30 20', 0.12),  color: 'rgb(160 40 25)',  border: alpha('140 30 20', 0.3)  },
  'Note de service':{ bg: alpha(T.hairlineRaw, 0.6), color: T.textTertiary,    border: T.hairline               },
  'Arrêté':         { bg: alpha('0 110 90', 0.12),   color: 'rgb(0 120 95)',   border: alpha('0 110 90', 0.3)   },
  'Texte':          { bg: alpha(T.hairlineRaw, 0.6), color: T.textTertiary,    border: T.hairline               },
};

const PRIORITY_CONFIG = {
  'Urgente': { raw: T.criticalRaw,  color: T.critical  },
  'Haute':   { raw: T.strategicRaw, color: T.strategic },
  'Moyenne': { raw: T.intelRaw,     color: T.intel     },
  'Faible':  { raw: T.hairlineRaw,  color: T.textTertiary },
};

const NIVEAU_RAW = (n) => n === 'élevé' ? T.criticalRaw : n === 'moyen' ? T.strategicRaw : T.positiveRaw;
const NIVEAU_COLOR = (n) => n === 'élevé' ? T.critical : n === 'moyen' ? T.strategic : T.positive;
const PROB_RAW = (p) => p === 'haute' ? T.criticalRaw : p === 'moyenne' ? T.strategicRaw : T.positiveRaw;
const PROB_COLOR = (p) => p === 'haute' ? T.critical : p === 'moyenne' ? T.strategic : T.positive;
const SCORE_COLOR = (s) => s > 70 ? T.critical : s > 40 ? T.strategic : T.positive;
const SCORE_RAW = (s) => s > 70 ? T.criticalRaw : s > 40 ? T.strategicRaw : T.positiveRaw;

const ALL_TYPES = ['Loi', 'Décret', 'Circulaire', 'Note de service', 'Arrêté', 'Dahir'];

function formatDate(d) {
  if (!d) return '—';
  return new Date(d).toLocaleDateString('fr-FR', { day: '2-digit', month: 'long', year: 'numeric' });
}

// ─── Skeleton ─────────────────────────────────────────────────────────────────
function Skeleton({ w = '100%', h = 16, r = 6, mb = 0 }) {
  return (
    <div className="animate-shimmer" style={{ width: w, height: h, borderRadius: r, marginBottom: mb, background: T.surface2 }} />
  );
}

function CardSkeleton() {
  return (
    <div style={{ background: T.surface, border: `1px solid ${T.hairline}`, borderRadius: 12, padding: '18px 20px', marginBottom: 12 }}>
      <div style={{ display: 'flex', gap: 10, marginBottom: 12 }}>
        <Skeleton w={72} h={22} r={99} />
        <Skeleton w={90} h={22} r={99} />
      </div>
      <Skeleton h={18} mb={8} />
      <Skeleton w="75%" h={14} mb={10} />
      <Skeleton h={12} mb={4} />
      <Skeleton w="90%" h={12} />
    </div>
  );
}

// ─── TypeBadge ────────────────────────────────────────────────────────────────
function TypeBadge({ type, small }) {
  const cfg = TYPE_CONFIG[type] || TYPE_CONFIG['Texte'];
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center',
      padding: small ? '1px 8px' : '2px 10px',
      borderRadius: 99,
      fontSize: small ? 10 : 11,
      fontWeight: 600,
      color: cfg.color,
      background: cfg.bg,
      border: `1px solid ${cfg.border}`,
      letterSpacing: '0.02em',
      whiteSpace: 'nowrap',
    }}>
      {type}
    </span>
  );
}

function Badge({ label, raw, small }) {
  return (
    <span style={{
      display: 'inline-block',
      padding: small ? '1px 8px' : '2px 10px',
      borderRadius: 99,
      fontSize: small ? 10 : 11,
      fontWeight: 600,
      color: `rgb(${raw})`,
      background: alpha(raw, 0.1),
      border: `1px solid ${alpha(raw, 0.3)}`,
      letterSpacing: '0.02em',
      whiteSpace: 'nowrap',
    }}>
      {label}
    </span>
  );
}

function Tag({ label }) {
  return (
    <span style={{
      display: 'inline-block', padding: '2px 8px', borderRadius: 6,
      fontSize: 10.5, fontWeight: 500, color: T.textSecondary,
      background: T.surface2, border: `1px solid ${T.hairline}`,
    }}>
      {label}
    </span>
  );
}

// ─── Document viewer modal ────────────────────────────────────────────────────
function DocumentModal({ regulation, onClose }) {
  // 'loading' | 'ok' | 'crossorigin' | 'blocked'
  const [iframeStatus, setIframeStatus] = useState('loading');

  // Close on Escape
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);

  // Detect whether the iframe actually loaded content
  const handleLoad = useCallback((e) => {
    const iframe = e.currentTarget;
    try {
      const doc = iframe.contentDocument;
      // Null doc or empty body on an HTML page → likely X-Frame-Options blocked
      if (!doc || (doc.body && doc.body.childElementCount === 0 && !regulation.isPdf)) {
        setIframeStatus('blocked');
      } else {
        setIframeStatus('ok');
      }
    } catch {
      // SecurityError — cross-origin.
      // PDFs: Chrome renders them natively even cross-origin → safe to show.
      // HTML pages cross-origin: we can't distinguish blocked vs allowed,
      // so show iframe + a soft warning link.
      setIframeStatus(regulation.isPdf ? 'ok' : 'crossorigin');
    }
  }, [regulation.isPdf]);

  const handleError = useCallback(() => setIframeStatus('blocked'), []);

  const sourceBadgeStyle = {
    display: 'inline-block', padding: '2px 8px', borderRadius: 99,
    fontSize: 10.5, fontWeight: 500, whiteSpace: 'nowrap',
    color: regulation.source === 'tax.gov.ma' ? T.intel : 'rgb(103 58 183)',
    background: regulation.source === 'tax.gov.ma' ? alpha(T.intelRaw, 0.08) : alpha('103 58 183', 0.08),
    border: `1px solid ${regulation.source === 'tax.gov.ma' ? alpha(T.intelRaw, 0.2) : alpha('103 58 183', 0.2)}`,
  };

  return (
    // Fixed overlay — renders above everything, no portal needed
    <div
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      style={{
        position: 'fixed', inset: 0, zIndex: 9999,
        background: 'rgba(20 22 28 / 0.55)',
        backdropFilter: 'blur(4px)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '24px',
        animation: 'fadeOverlay 0.18s ease',
      }}
    >
      <style>{`
        @keyframes fadeOverlay { from { opacity:0 } to { opacity:1 } }
        @keyframes slideUp { from { opacity:0; transform:translateY(16px) } to { opacity:1; transform:translateY(0) } }
      `}</style>

      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: T.surface,
          border: `1px solid ${T.hairline}`,
          borderRadius: 14,
          boxShadow: '0 24px 64px rgba(20,22,28,0.22)',
          width: '100%', maxWidth: 900,
          height: '90vh',
          display: 'flex', flexDirection: 'column',
          animation: 'slideUp 0.22s cubic-bezier(0.22,1,0.36,1)',
          overflow: 'hidden',
        }}
      >
        {/* ── Modal header ── */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: 10,
          padding: '14px 18px',
          borderBottom: `1px solid ${T.hairline}`,
          background: T.surface,
          flexShrink: 0,
        }}>
          <div style={{ width: 28, height: 28, borderRadius: 7, background: alpha(T.intelRaw, 0.1), display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <FileText size={14} color={T.intel} />
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: T.textPrimary, lineHeight: 1.35, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {regulation.title}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 3 }}>
              <span style={sourceBadgeStyle}>{regulation.source}</span>
              <span style={{ fontSize: 10.5, color: T.textTertiary }}>{formatDate(regulation.date)}</span>
              {regulation.isPdf && <TypeBadge type="PDF" small />}
            </div>
          </div>

          {/* Open in new tab — always visible */}
          <a
            href={regulation.url}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 5,
              padding: '6px 12px', borderRadius: 7,
              background: alpha(T.intelRaw, 0.07),
              border: `1px solid ${alpha(T.intelRaw, 0.2)}`,
              color: T.intel, fontSize: 12, fontWeight: 600,
              textDecoration: 'none', flexShrink: 0,
            }}
          >
            <ExternalLink size={12} />
            Nouvel onglet
          </a>

          <button
            onClick={onClose}
            style={{
              width: 30, height: 30, borderRadius: 8, border: 'none',
              background: T.surface2, cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: T.textTertiary, flexShrink: 0,
            }}
          >
            <X size={15} />
          </button>
        </div>

        {/* ── Modal body ── */}
        <div style={{ flex: 1, position: 'relative', overflow: 'hidden' }}>

          {/* Loading spinner */}
          {iframeStatus === 'loading' && (
            <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 12, background: T.surface2 }}>
              <Loader2 size={28} color={T.intel} style={{ animation: 'spin 1s linear infinite' }} />
              <span style={{ fontSize: 13, color: T.textTertiary }}>Chargement du document…</span>
            </div>
          )}

          {/* Blocked / unavailable */}
          {iframeStatus === 'blocked' && (
            <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 14, background: T.surface2, padding: '32px' }}>
              <div style={{ width: 48, height: 48, borderRadius: 12, background: alpha(T.strategicRaw, 0.1), display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <FileText size={22} color={T.strategic} />
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: T.textPrimary, marginBottom: 6 }}>
                  Ce document ne peut pas être affiché en ligne
                </div>
                <div style={{ fontSize: 12, color: T.textTertiary, maxWidth: 360, lineHeight: 1.6 }}>
                  Le serveur source ({regulation.source}) interdit l'affichage dans un cadre intégré (X-Frame-Options).
                </div>
              </div>
              <a
                href={regulation.url}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: 8,
                  padding: '10px 20px', borderRadius: 9,
                  background: T.intel, border: `1px solid ${T.intel}`,
                  color: '#fff', fontSize: 13, fontWeight: 600,
                  textDecoration: 'none',
                  boxShadow: `0 3px 10px ${alpha(T.intelRaw, 0.25)}`,
                }}
              >
                <ExternalLink size={14} />
                Ouvrir dans un nouvel onglet
              </a>
            </div>
          )}

          {/* Iframe — shown for 'ok' and 'crossorigin' */}
          <iframe
            src={regulation.url}
            title={regulation.title}
            onLoad={handleLoad}
            onError={handleError}
            style={{
              width: '100%',
              height: '100%',
              border: 'none',
              display: iframeStatus === 'blocked' ? 'none' : 'block',
              opacity: iframeStatus === 'loading' ? 0 : 1,
              transition: 'opacity 0.25s',
            }}
          />

          {/* Soft warning for cross-origin HTML pages */}
          {iframeStatus === 'crossorigin' && (
            <div style={{
              position: 'absolute', bottom: 0, left: 0, right: 0,
              padding: '10px 16px',
              background: alpha(T.strategicRaw, 0.1),
              borderTop: `1px solid ${alpha(T.strategicRaw, 0.2)}`,
              display: 'flex', alignItems: 'center', gap: 10,
            }}>
              <span style={{ fontSize: 12, color: T.strategic, flex: 1 }}>
                Si le document ne s'affiche pas correctement en raison des restrictions du serveur —
              </span>
              <a
                href={regulation.url}
                target="_blank"
                rel="noopener noreferrer"
                style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: 12, fontWeight: 600, color: T.intel, textDecoration: 'none', whiteSpace: 'nowrap' }}
              >
                <ExternalLink size={12} /> Ouvrir dans un nouvel onglet
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Agent animation terminal ─────────────────────────────────────────────────
function AgentAnimation({ onDone }) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const t1 = setTimeout(() => setStep(1), 2000);
    const t2 = setTimeout(() => setStep(2), 2400);
    const t3 = setTimeout(() => setStep(3), 4400);
    const t4 = setTimeout(() => setStep(4), 4800);
    const t5 = setTimeout(() => setStep(5), 6800);
    const t6 = setTimeout(() => { setStep(6); onDone(); }, 7200);
    return () => [t1,t2,t3,t4,t5,t6].forEach(clearTimeout);
  }, [onDone]);

  const steps = [
    { label: 'Agent Juridique', msg: 'lecture et classification du texte réglementaire...', doneAt: 1, activeAt: 0 },
    { label: 'Agent Impact',    msg: "modélisation de l'impact sur le portefeuille CDG Capital...", doneAt: 3, activeAt: 2 },
    { label: 'Agent Recommandation', msg: 'génération des recommandations stratégiques...', doneAt: 5, activeAt: 4 },
  ];

  return (
    <div style={{
      background: 'rgb(18 22 34)',
      border: `1px solid rgb(38 48 70)`,
      borderRadius: 10,
      padding: '16px 18px',
      fontFamily: 'JetBrains Mono, ui-monospace, monospace',
      margin: '16px 0',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginBottom: 14 }}>
        {[T.critical, T.strategic, T.positive].map(c => (
          <div key={c} style={{ width: 8, height: 8, borderRadius: '50%', background: c }} />
        ))}
        <span style={{ marginLeft: 6, fontSize: 10, color: 'rgb(90 110 140)' }}>sovereign-mind — analyse réglementaire</span>
      </div>
      {steps.map(({ label, msg, doneAt, activeAt }, i) => {
        const done   = step >= doneAt;
        const active = step === activeAt;
        const waiting = step < activeAt;
        return (
          <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, marginBottom: 12, opacity: waiting ? 0.3 : 1, transition: 'opacity 0.4s' }}>
            <div style={{ paddingTop: 1, flexShrink: 0 }}>
              {done   ? <CheckCircle size={14} color={T.positive} />
               : active ? <Loader2 size={14} color={T.intel} style={{ animation: 'spin 1s linear infinite' }} />
               : <div style={{ width: 14, height: 14, borderRadius: '50%', border: '2px solid rgb(50 65 90)' }} />}
            </div>
            <div style={{ fontSize: 11.5 }}>
              <span style={{ color: done ? T.positive : active ? T.intel : 'rgb(90 110 140)', fontWeight: 600 }}>{label}</span>
              <span style={{ color: 'rgb(90 110 140)' }}> — </span>
              <span style={{ color: 'rgb(140 160 190)' }}>{msg}
                {active && <span style={{ display:'inline-block', width:6, height:12, background:T.intel, marginLeft:3, verticalAlign:'middle', animation:'blink 0.9s step-end infinite' }} />}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ─── Analysis results panel ───────────────────────────────────────────────────
function AnalysisPanel({ analysis, regulation, onClose }) {
  const generatePDF = async () => {
    const { default: jsPDF } = await import('jspdf');
    const { default: autoTable } = await import('jspdf-autotable');
    const doc = new jsPDF({ orientation: 'p', unit: 'mm', format: 'a4' });
    const W = doc.internal.pageSize.getWidth();
    const headerRGB = [13, 71, 161];
    const textRGB   = [20, 22, 28];
    const mutedRGB  = [100, 110, 130];

    // ── Cover ──
    doc.setFillColor(...headerRGB);
    doc.rect(0, 0, W, 56, 'F');
    doc.setTextColor(255,255,255);
    doc.setFont('helvetica','bold'); doc.setFontSize(18);
    doc.text("Analyse d'Impact Réglementaire", 14, 22);
    doc.setFont('helvetica','normal'); doc.setFontSize(9);
    const titleLines = doc.splitTextToSize(regulation.title, W - 28);
    doc.text(titleLines, 14, 32);
    doc.text(`Date du texte : ${formatDate(regulation.date)}  |  Généré le : ${new Date().toLocaleDateString('fr-FR')}`, 14, 32 + titleLines.length * 5 + 4);
    // Score badge
    const scoreRGB = analysis.score_impact > 70 ? [192,57,43] : analysis.score_impact > 40 ? [217,122,44] : [31,138,107];
    doc.setFillColor(...scoreRGB); doc.roundedRect(W-42, 8, 28, 12, 3, 3, 'F');
    doc.setTextColor(255,255,255); doc.setFont('helvetica','bold'); doc.setFontSize(10);
    doc.text(`${analysis.score_impact}/100`, W-28, 16, { align:'center' });

    doc.setTextColor(...textRGB);
    let y = 64;

    const divider = (title) => {
      if (y > 255) { doc.addPage(); y = 18; }
      doc.setFillColor(...headerRGB); doc.rect(0, y, W, 9, 'F');
      doc.setTextColor(255,255,255); doc.setFont('helvetica','bold'); doc.setFontSize(10);
      doc.text(title, 14, y + 6.3);
      doc.setTextColor(...textRGB); y += 14;
    };

    const addText = (text, opts = {}) => {
      const lines = doc.splitTextToSize(text || '', W - 28);
      doc.setFontSize(opts.size || 10); doc.setFont('helvetica', opts.bold ? 'bold' : 'normal');
      doc.setTextColor(...(opts.color || textRGB));
      if (y + lines.length * 5 > 282) { doc.addPage(); y = 18; }
      doc.text(lines, 14, y); y += lines.length * 5 + (opts.after || 3);
    };

    // ── Section 1 ──
    divider('Section 1 — Résumé & Classification');
    addText(`Type d'impact : ${analysis.type_impact}   |   Urgence : ${analysis.urgence}   |   Score : ${analysis.score_impact}/100`, { bold: true, after: 4 });
    addText(analysis.resume, { after: 4 });
    addText(analysis.score_justification, { size: 9, color: mutedRGB, after: 5 });

    // ── Section 2 ──
    divider('Section 2 — Entités impactées');
    autoTable(doc, {
      startY: y,
      head: [['Entité', 'Impact', 'Niveau']],
      body: (analysis.entites_impactees || []).map(e => [e.entite, e.impact, e.niveau?.toUpperCase()]),
      theme: 'grid',
      headStyles: { fillColor: headerRGB, fontSize: 9 },
      bodyStyles: { fontSize: 8.5, textColor },
      margin: { left: 14, right: 14 },
    });
    y = doc.lastAutoTable.finalY + 6;

    // ── Section 3 ──
    divider('Section 3 — Impacts');
    const fi = analysis.impact_financier || {};
    addText('Impact Financier', { bold: true, size: 11 });
    addText(`Estimation : ${fi.estimation_mdh ? fi.estimation_mdh + ' MDH' : 'À évaluer'}   |   Sens : ${fi.sens || '—'}`, { after: 2 });
    addText(fi.description || '', { after: 4 });
    addText('Impact Opérationnel', { bold: true, size: 11 });
    addText(analysis.impact_operationnel || '', { after: 4 });
    addText('Impact Conformité', { bold: true, size: 11 });
    addText(analysis.impact_conformite || '', { after: 5 });

    // ── Section 4 ──
    divider('Section 4 — Risques');
    autoTable(doc, {
      startY: y,
      head: [['Risque', 'Probabilité', 'Détail']],
      body: (analysis.risques || []).map(r => [r.risque, r.probabilite?.toUpperCase(), r.detail]),
      theme: 'grid',
      headStyles: { fillColor: headerRGB, fontSize: 9 },
      bodyStyles: { fontSize: 8.5 },
      margin: { left: 14, right: 14 },
    });
    y = doc.lastAutoTable.finalY + 6;

    // ── Section 5 ──
    divider('Section 5 — Recommandations');
    autoTable(doc, {
      startY: y,
      head: [['Priorité', 'Action', 'Responsable', 'Délai']],
      body: (analysis.recommandations || []).map(r => [r.priorite, r.action, r.responsable, r.delai]),
      theme: 'grid',
      headStyles: { fillColor: headerRGB, fontSize: 9 },
      bodyStyles: { fontSize: 8.5 },
      margin: { left: 14, right: 14 },
    });

    // Footer on all pages
    const totalPages = doc.internal.getNumberOfPages();
    for (let p = 1; p <= totalPages; p++) {
      doc.setPage(p);
      doc.setFontSize(8); doc.setFont('helvetica','italic');
      doc.setTextColor(...mutedRGB);
      doc.text('Document généré par Sovereign Mind — Confidentiel', 14, 292);
      doc.text(`Page ${p}/${totalPages}`, W - 14, 292, { align: 'right' });
    }

    doc.save(`analyse-reglementaire-${regulation.id}.pdf`);
  };

  const fi = analysis.impact_financier || {};
  const sensIcon = fi.sens === 'positif' ? <TrendingUp size={15} color={T.positive} />
                 : fi.sens === 'négatif'  ? <TrendingDown size={15} color={T.critical} />
                 : <Minus size={15} color={T.textTertiary} />;

  const priorityOrder = { 'Urgente': 0, 'Haute': 1, 'Moyenne': 2, 'Faible': 3 };
  const sortedRecos = [...(analysis.recommandations || [])].sort((a,b) => (priorityOrder[a.priorite]??9) - (priorityOrder[b.priorite]??9));

  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: 'auto' }}
      exit={{ opacity: 0, height: 0 }}
      transition={{ duration: 0.35, ease: [0.22,1,0.36,1] }}
      style={{ overflow: 'hidden' }}
    >
      <div style={{ borderTop: `1px solid ${T.hairline}`, margin: '16px -20px -18px', padding: '20px 20px 20px' }}>

        {/* Header row */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', marginBottom: 18 }}>
          <Badge label={analysis.type_impact} raw={analysis.type_impact === 'Direct' ? T.criticalRaw : analysis.type_impact === 'Indirect' ? T.strategicRaw : T.positiveRaw} />
          <Badge label={analysis.urgence} raw={analysis.urgence === 'Immédiate' ? T.criticalRaw : analysis.urgence === 'Court terme' ? T.strategicRaw : T.intelRaw} />
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 4, marginLeft: 'auto' }}>
            <span style={{ fontSize: 11, color: T.textTertiary }}>Score d'impact</span>
            <span style={{ fontSize: 24, fontWeight: 800, color: SCORE_COLOR(analysis.score_impact) }}>{analysis.score_impact}</span>
            <span style={{ fontSize: 13, color: T.textTertiary }}>/100</span>
          </div>
        </div>

        {/* Résumé */}
        <div style={{ marginBottom: 18 }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: T.textPrimary, textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 6 }}>Résumé</div>
          <p style={{ fontSize: 13, color: T.textSecondary, lineHeight: 1.7 }}>{analysis.resume}</p>
        </div>

        {/* Entités impactées */}
        {(analysis.entites_impactees || []).length > 0 && (
          <div style={{ marginBottom: 18 }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: T.textPrimary, textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 8 }}>Entités impactées</div>
            <div style={{ border: `1px solid ${T.hairline}`, borderRadius: 10, overflow: 'hidden' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12 }}>
                <thead>
                  <tr style={{ background: T.surface2 }}>
                    {['Entité','Impact','Niveau'].map(h => (
                      <th key={h} style={{ textAlign:'left', padding:'8px 12px', color:T.textTertiary, fontWeight:600, fontSize:10, textTransform:'uppercase', letterSpacing:'0.06em', borderBottom:`1px solid ${T.hairline}` }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {analysis.entites_impactees.map((e,i) => (
                    <tr key={i} style={{ borderBottom: i < analysis.entites_impactees.length-1 ? `1px solid ${T.hairline}` : 'none' }}>
                      <td style={{ padding:'9px 12px', fontWeight:600, color:T.textPrimary, whiteSpace:'nowrap' }}>{e.entite}</td>
                      <td style={{ padding:'9px 12px', color:T.textSecondary, fontSize:11.5 }}>{e.impact}</td>
                      <td style={{ padding:'9px 12px' }}><Badge label={e.niveau} raw={NIVEAU_RAW(e.niveau)} small /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Impact financier */}
        <div style={{ marginBottom: 18 }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: T.textPrimary, textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 8 }}>Impact Financier</div>
          <div style={{ display: 'flex', gap: 12 }}>
            <div style={{ background: T.surface2, border: `1px solid ${T.hairline}`, borderRadius: 10, padding: '14px 16px', minWidth: 160 }}>
              <div style={{ fontSize: 10, color: T.textTertiary, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 6 }}>Estimation</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                {sensIcon}
                <span style={{ fontSize: 20, fontWeight: 700, color: fi.sens === 'positif' ? T.positive : fi.sens === 'négatif' ? T.critical : T.textPrimary }}>
                  {fi.estimation_mdh ? `${fi.estimation_mdh} MDH` : 'À évaluer'}
                </span>
              </div>
            </div>
            <div style={{ flex: 1, background: T.surface2, border: `1px solid ${T.hairline}`, borderRadius: 10, padding: '14px 16px' }}>
              <div style={{ fontSize: 10, color: T.textTertiary, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 6 }}>Description</div>
              <p style={{ fontSize: 12.5, color: T.textSecondary, lineHeight: 1.6 }}>{fi.description}</p>
            </div>
          </div>
        </div>

        {/* Opérationnel & Conformité */}
        <div style={{ display: 'flex', gap: 12, marginBottom: 18 }}>
          {[['Impact Opérationnel', analysis.impact_operationnel], ['Impact Conformité', analysis.impact_conformite]].map(([title, text]) => (
            <div key={title} style={{ flex: 1, background: T.surface2, border: `1px solid ${T.hairline}`, borderRadius: 10, padding: '14px 16px' }}>
              <div style={{ fontSize: 10, fontWeight: 700, color: T.textPrimary, textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 8 }}>{title}</div>
              <p style={{ fontSize: 12, color: T.textSecondary, lineHeight: 1.65 }}>{text}</p>
            </div>
          ))}
        </div>

        {/* Risques */}
        {(analysis.risques || []).length > 0 && (
          <div style={{ marginBottom: 18 }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: T.textPrimary, textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 8, display:'flex', alignItems:'center', gap:6 }}>
              <AlertTriangle size={12} color={T.strategic} /> Risques
            </div>
            <div style={{ border: `1px solid ${T.hairline}`, borderRadius: 10, overflow: 'hidden' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12 }}>
                <thead>
                  <tr style={{ background: T.surface2 }}>
                    {['Risque','Probabilité','Détail'].map(h => (
                      <th key={h} style={{ textAlign:'left', padding:'8px 12px', color:T.textTertiary, fontWeight:600, fontSize:10, textTransform:'uppercase', letterSpacing:'0.06em', borderBottom:`1px solid ${T.hairline}` }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {analysis.risques.map((r,i) => (
                    <tr key={i} style={{ borderBottom: i < analysis.risques.length-1 ? `1px solid ${T.hairline}` : 'none', background: i%2===0 ? T.surface : T.surface2 }}>
                      <td style={{ padding:'9px 12px', color:T.textPrimary, fontWeight:500 }}>{r.risque}</td>
                      <td style={{ padding:'9px 12px' }}><Badge label={r.probabilite} raw={PROB_RAW(r.probabilite)} small /></td>
                      <td style={{ padding:'9px 12px', color:T.textSecondary, fontSize:11.5 }}>{r.detail}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Opportunités */}
        {(analysis.opportunites || []).length > 0 && (
          <div style={{ marginBottom: 18 }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: T.textPrimary, textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 8, display:'flex', alignItems:'center', gap:6 }}>
              <TrendingUp size={12} color={T.positive} /> Opportunités
            </div>
            <ul style={{ margin:0, padding:0, listStyle:'none' }}>
              {analysis.opportunites.map((o,i) => (
                <li key={i} style={{ display:'flex', alignItems:'flex-start', gap:8, padding:'5px 0', borderBottom:`1px solid ${alpha(T.hairlineRaw, 0.5)}`, fontSize:12.5, color:T.textSecondary }}>
                  <ChevronRight size={12} color={T.positive} style={{ marginTop:3, flexShrink:0 }} /> {o}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Recommandations */}
        {sortedRecos.length > 0 && (
          <div style={{ marginBottom: 20 }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: T.textPrimary, textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 10 }}>Recommandations</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {sortedRecos.map((r, i) => {
                const cfg = PRIORITY_CONFIG[r.priorite] || PRIORITY_CONFIG['Faible'];
                return (
                  <div key={i} style={{ background: T.surface2, border: `1px solid ${T.hairline}`, borderRadius: 10, padding: '14px 16px', borderLeft: `3px solid ${cfg.color}` }}>
                    <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:6, flexWrap:'wrap' }}>
                      <Badge label={r.priorite} raw={cfg.raw} small />
                      <span style={{ fontSize: 13, fontWeight: 700, color: T.textPrimary, flex:1 }}>{r.action}</span>
                    </div>
                    <div style={{ display:'flex', gap:6, marginBottom:8 }}>
                      <Tag label={`👤 ${r.responsable}`} />
                      <Tag label={`⏱ ${r.delai}`} />
                    </div>
                    <p style={{ fontSize: 12, color: T.textSecondary, lineHeight: 1.6 }}>{r.detail}</p>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* PDF button */}
        <div style={{ display:'flex', justifyContent:'flex-end', paddingTop:4 }}>
          <button
            onClick={generatePDF}
            style={{
              display:'flex', alignItems:'center', gap:8,
              padding:'9px 18px', borderRadius:8,
              background: T.intel, border:`1px solid ${T.intel}`,
              color:'#fff', fontWeight:600, fontSize:13, cursor:'pointer',
              boxShadow: `0 3px 10px ${alpha(T.intelRaw, 0.25)}`,
            }}
          >
            <FileDown size={14} />
            Télécharger l'analyse PDF
          </button>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Law card ─────────────────────────────────────────────────────────────────
function LawCard({ regulation, isActive, onActivate, onClose }) {
  const [phase, setPhase]       = useState('idle');    // idle | animating | done | error
  const [analysis, setAnalysis] = useState(null);
  const [error, setError]       = useState(null);
  const [docModalOpen, setDocModalOpen] = useState(false);

  const handleAnalyse = async () => {
    if (!isActive) { onActivate(); }
    if (phase === 'done' && analysis) return;           // already done — just expand

    setPhase('animating');
    setError(null);

    try {
      const result = await analyzeRegulation(regulation);
      setAnalysis(result);
      // Phase will be flipped to 'done' by AgentAnimation's onDone callback
    } catch (e) {
      setPhase('error');
      setError(e.message);
    }
  };

  const handleAnimDone = useCallback(() => {
    if (analysis) setPhase('done');
  }, [analysis]);

  // When analysis arrives while animation is still running, wait for anim
  useEffect(() => {
    if (analysis && phase === 'animating') {
      // animation timer will call handleAnimDone after its last step
    }
    if (analysis && phase !== 'animating' && phase !== 'done') {
      setPhase('done');
    }
  }, [analysis, phase]);

  const isOpen = isActive && (phase !== 'idle');

  return (
    <div style={{
      background: T.surface,
      border: `1px solid ${isActive ? alpha(T.intelRaw, 0.4) : T.hairline}`,
      borderRadius: 12,
      padding: '18px 20px',
      marginBottom: 10,
      boxShadow: isActive ? `0 0 0 3px ${alpha(T.intelRaw, 0.08)}, 0 4px 16px ${alpha(T.intelRaw, 0.08)}` : '0 1px 3px rgba(20,22,28,0.04)',
      transition: 'box-shadow 0.2s, border-color 0.2s',
    }}>
      {/* Card header row */}
      <div style={{ display:'flex', alignItems:'flex-start', gap:8, marginBottom:10, flexWrap:'wrap' }}>
        <TypeBadge type={regulation.type} />
        <span style={{
          display:'inline-block', padding:'2px 8px', borderRadius:99, fontSize:10.5, fontWeight:500,
          color: regulation.source === 'tax.gov.ma' ? T.intel : 'rgb(103 58 183)',
          background: regulation.source === 'tax.gov.ma' ? alpha(T.intelRaw,0.08) : alpha('103 58 183',0.08),
          border: `1px solid ${regulation.source === 'tax.gov.ma' ? alpha(T.intelRaw,0.2) : alpha('103 58 183',0.2)}`,
        }}>
          {regulation.source}
        </span>
        <span style={{ marginLeft:'auto', fontSize:11, color:T.textTertiary, whiteSpace:'nowrap' }}>
          {formatDate(regulation.date)}
        </span>
      </div>

      {/* Title */}
      <div style={{ fontSize:14, fontWeight:700, color:T.textPrimary, lineHeight:1.45, marginBottom:8 }}>
        {regulation.title}
      </div>

      {/* Excerpt */}
      <p style={{ fontSize:12.5, color:T.textSecondary, lineHeight:1.65, marginBottom:12 }}>
        {regulation.excerpt?.slice(0,220)}{regulation.excerpt?.length > 220 ? '…' : ''}
      </p>

      {/* Action row */}
      <div style={{ display:'flex', alignItems:'center', gap:8, flexWrap:'wrap' }}>

        {/* ── Voir le document (always visible) ── */}
        <button
          onClick={() => setDocModalOpen(true)}
          style={{
            display:'inline-flex', alignItems:'center', gap:5,
            padding:'5px 11px', borderRadius:6, fontSize:12, fontWeight:500,
            color: T.intel,
            background: alpha(T.intelRaw, 0.07),
            border: `1px solid ${alpha(T.intelRaw, 0.22)}`,
            cursor:'pointer', transition:'background 0.15s',
          }}
          onMouseEnter={e => e.currentTarget.style.background = alpha(T.intelRaw, 0.13)}
          onMouseLeave={e => e.currentTarget.style.background = alpha(T.intelRaw, 0.07)}
        >
          <FileText size={11} /> Voir le document
        </button>

        {/* ── Télécharger le PDF ── */}
        {regulation.isPdf ? (
          <a
            href={regulation.url}
            download
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display:'inline-flex', alignItems:'center', gap:5,
              padding:'5px 11px', borderRadius:6, fontSize:12, fontWeight:500,
              color: T.positive,
              background: alpha(T.positiveRaw, 0.07),
              border: `1px solid ${alpha(T.positiveRaw, 0.22)}`,
              textDecoration:'none', cursor:'pointer',
            }}
          >
            <Download size={11} /> Télécharger le PDF
          </a>
        ) : (
          <span
            title="Aucun PDF direct disponible pour ce texte"
            style={{
              display:'inline-flex', alignItems:'center', gap:5,
              padding:'5px 11px', borderRadius:6, fontSize:12, fontWeight:500,
              color: T.textTertiary,
              background: T.surface2,
              border: `1px solid ${T.hairline}`,
              cursor:'not-allowed', opacity:0.55,
            }}
          >
            <Download size={11} /> Télécharger le PDF
          </span>
        )}

        {/* ── Analyser l'impact ── */}
        <button
          onClick={handleAnalyse}
          disabled={phase === 'animating'}
          style={{
            display:'inline-flex', alignItems:'center', gap:6,
            padding:'6px 14px', borderRadius:8,
            background: phase === 'done' ? alpha(T.positiveRaw,0.1) : T.intel,
            border: phase === 'done' ? `1px solid ${alpha(T.positiveRaw,0.3)}` : `1px solid ${T.intel}`,
            color: phase === 'done' ? T.positive : '#fff',
            fontSize:12.5, fontWeight:600, cursor: phase === 'animating' ? 'default' : 'pointer',
            opacity: phase === 'animating' ? 0.7 : 1,
            transition: 'all 0.2s',
          }}
        >
          {phase === 'done' ? <><CheckCircle size={13} /> Analyse effectuée</>
           : phase === 'animating' ? <><Loader2 size={13} style={{animation:'spin 1s linear infinite'}} /> Analyse en cours…</>
           : <><Zap size={13} /> Analyser l'impact</>}
        </button>

        {/* ── Fermer ── */}
        {isOpen && (
          <button onClick={onClose} style={{ marginLeft:'auto', display:'inline-flex', alignItems:'center', gap:4, fontSize:11.5, color:T.textTertiary, background:'none', border:'none', cursor:'pointer', padding:'4px 6px' }}>
            <X size={12} /> Fermer
          </button>
        )}
      </div>

      {/* ── Document viewer modal ── */}
      {docModalOpen && (
        <DocumentModal regulation={regulation} onClose={() => setDocModalOpen(false)} />
      )}

      {/* Expandable analysis area */}
      <AnimatePresence>
        {isActive && phase === 'animating' && (
          <AgentAnimation key="anim" onDone={handleAnimDone} />
        )}
        {isActive && phase === 'done' && analysis && (
          <AnalysisPanel key="panel" analysis={analysis} regulation={regulation} onClose={onClose} />
        )}
        {isActive && phase === 'error' && (
          <motion.div
            initial={{ opacity:0, y:6 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0 }}
            style={{ marginTop:14, padding:'12px 14px', background:alpha(T.criticalRaw,0.08), border:`1px solid ${alpha(T.criticalRaw,0.25)}`, borderRadius:8, fontSize:12, color:T.critical }}
          >
            ⚠ Erreur lors de l'analyse : {error}. Vérifiez que l’API locale tourne (npm run dev:full) et que la clé est configurée côté serveur.
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── Main page ────────────────────────────────────────────────────────────────
export function VeilleReglementaire() {
  const [regulations, setRegulations]   = useState([]);
  const [loading, setLoading]           = useState(true);
  const [lastUpdated, setLastUpdated]   = useState(null);
  const [sourceStatus, setSourceStatus] = useState({ tax: 'loading', sgg: 'loading' });
  const [filterSource, setFilterSource] = useState('all');
  const [filterType, setFilterType]     = useState('all');
  const [search, setSearch]             = useState('');
  const [sortOrder, setSortOrder]       = useState('newest');
  const [activeId, setActiveId]         = useState(null);
  const [refreshKey, setRefreshKey]     = useState(0);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setSourceStatus({ tax: 'loading', sgg: 'loading' });

    fetchLatestRegulations().then(({ regulations: regs, sourceStatus: ss }) => {
      if (cancelled) return;
      setRegulations(regs);
      setSourceStatus(ss);
      setLastUpdated(new Date());
      setLoading(false);
    }).catch(() => {
      if (cancelled) return;
      setSourceStatus({ tax: 'error', sgg: 'error' });
      setLoading(false);
    });

    return () => { cancelled = true; };
  }, [refreshKey]);

  // ── Filtered + sorted list ──
  const visible = regulations
    .filter(r => filterSource === 'all' || r.source === filterSource)
    .filter(r => filterType   === 'all' || r.type   === filterType)
    .filter(r => !search || r.title.toLowerCase().includes(search.toLowerCase()) || r.excerpt.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => {
      const da = new Date(a.date), db = new Date(b.date);
      return sortOrder === 'newest' ? db - da : da - db;
    });

  const pillStyle = (active) => ({
    padding: '5px 12px', borderRadius: 99, fontSize: 12, fontWeight: 500,
    cursor: 'pointer', transition: 'all 0.15s', border: 'none',
    background: active ? T.intel : T.surface,
    color: active ? '#fff' : T.textSecondary,
    boxShadow: active ? `0 2px 8px ${alpha(T.intelRaw,0.25)}` : `0 1px 2px rgba(20,22,28,0.06)`,
    outline: active ? 'none' : `1px solid ${T.hairline}`,
  });

  const SourceBadge = ({ src, status }) => (
    <div style={{ display:'inline-flex', alignItems:'center', gap:5, padding:'4px 10px', borderRadius:99, fontSize:11, fontWeight:500,
      background: status === 'ok' ? alpha(T.positiveRaw,0.1) : status === 'error' ? alpha(T.criticalRaw,0.1) : status === 'sample' ? alpha(T.strategicRaw,0.1) : T.surface2,
      color: status === 'ok' ? T.positive : status === 'error' ? T.critical : status === 'sample' ? T.strategic : T.textTertiary,
      border: `1px solid ${status === 'ok' ? alpha(T.positiveRaw,0.3) : status === 'error' ? alpha(T.criticalRaw,0.3) : T.hairline}`,
    }}>
      <span style={{ width:6, height:6, borderRadius:'50%', background:'currentColor', display:'inline-block' }} />
      {src} {status === 'ok' ? '✓' : status === 'error' ? '✗' : status === 'sample' ? '· données d’exemple' : '…'}
    </div>
  );

  return (
    <div style={{
      flex:1, display:'flex', flexDirection:'column', minHeight:0,
      background: T.canvas, color: T.textPrimary,
      fontFamily: 'Inter, ui-sans-serif, system-ui, sans-serif',
    }}>
      <style>{`
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
        @keyframes spin   { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
      `}</style>

      {/* ── Page header ── */}
      <div style={{
        padding:'15px 28px 13px', borderBottom:`1px solid ${T.hairline}`,
        background: T.surface,
        boxShadow: '0 1px 3px rgba(20,22,28,0.05)',
      }}>
        <div style={{ display:'flex', alignItems:'flex-start', justifyContent:'space-between', flexWrap:'wrap', gap:12 }}>
          <div>
            <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:4 }}>
              <div style={{ width:32, height:32, borderRadius:8, background:alpha(T.intelRaw,0.1), display:'flex', alignItems:'center', justifyContent:'center' }}>
                <Scale size={16} color={T.intel} />
              </div>
              <span style={{ fontSize:16, fontWeight:700, color:T.textPrimary }}>Veille Réglementaire</span>
            </div>
            <p style={{ fontSize:11.5, color:T.textTertiary, marginLeft:42 }}>
              Suivi en temps réel des textes législatifs et réglementaires marocains
            </p>
          </div>

          <div style={{ display:'flex', alignItems:'center', gap:10, flexWrap:'wrap' }}>
            <SourceBadge src="tax.gov.ma" status={sourceStatus.tax} />
            <SourceBadge src="sgg.gov.ma" status={sourceStatus.sgg} />
            {lastUpdated && (
              <span style={{ fontSize:10.5, color:T.textDisabled }}>
                Mis à jour {lastUpdated.toLocaleTimeString('fr-FR', { hour:'2-digit', minute:'2-digit' })}
              </span>
            )}
            <button
              onClick={() => { setActiveId(null); setRefreshKey(k => k+1); }}
              style={{ display:'flex', alignItems:'center', gap:5, padding:'5px 10px', borderRadius:7, background:T.surface2, border:`1px solid ${T.hairline}`, color:T.textSecondary, fontSize:12, cursor:'pointer' }}
            >
              <RefreshCw size={12} /> Actualiser
            </button>
          </div>
        </div>
      </div>

      {/* ── Transparency banner ── */}
      {(sourceStatus.tax !== 'ok' || sourceStatus.sgg !== 'ok') && !loading && (
        <div role="note" style={{ padding:'8px 28px', background:alpha(T.strategicRaw,0.08), borderBottom:`1px solid ${T.hairline}`, fontSize:11.5, color:T.textSecondary }}>
          Textes d’exemple fictifs, non issus des sites officiels. L’analyse d’impact est produite par un modèle d’IA via le serveur de l’application : à vérifier avant toute décision.</div>
      )}

      {/* ── Filter bar ── */}
      <div style={{
        padding:'12px 28px', borderBottom:`1px solid ${T.hairline}`,
        background: T.surface, display:'flex', alignItems:'center', gap:12, flexWrap:'wrap',
      }}>
        {/* Source filter */}
        <div style={{ display:'flex', gap:4 }}>
          {[['all','Toutes les sources'],['tax.gov.ma','tax.gov.ma'],['sgg.gov.ma','sgg.gov.ma']].map(([val,label]) => (
            <button key={val} onClick={() => setFilterSource(val)} style={pillStyle(filterSource===val)}>{label}</button>
          ))}
        </div>

        <div style={{ width:1, height:24, background:T.hairline }} />

        {/* Type filter */}
        <div style={{ display:'flex', gap:4, flexWrap:'wrap' }}>
          <button onClick={() => setFilterType('all')} style={pillStyle(filterType==='all')}>Tous types</button>
          {ALL_TYPES.map(t => (
            <button key={t} onClick={() => setFilterType(t)} style={pillStyle(filterType===t)}>{t}</button>
          ))}
        </div>

        <div style={{ width:1, height:24, background:T.hairline }} />

        {/* Search */}
        <div style={{ position:'relative', flex:1, minWidth:180 }}>
          <Search size={13} color={T.textTertiary} style={{ position:'absolute', left:10, top:'50%', transform:'translateY(-50%)', pointerEvents:'none' }} />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Rechercher un texte…"
            style={{
              width:'100%', padding:'6px 10px 6px 30px', borderRadius:8, fontSize:12.5,
              border:`1px solid ${T.hairline}`, background:T.surface, color:T.textPrimary,
              outline:'none', fontFamily:'inherit',
            }}
          />
          {search && (
            <button onClick={() => setSearch('')} style={{ position:'absolute', right:8, top:'50%', transform:'translateY(-50%)', background:'none', border:'none', cursor:'pointer', color:T.textTertiary, display:'flex', alignItems:'center' }}>
              <X size={12} />
            </button>
          )}
        </div>

        {/* Sort */}
        <div style={{ display:'flex', gap:4 }}>
          {[['newest','Plus récent'],['oldest','Plus ancien']].map(([val,label]) => (
            <button key={val} onClick={() => setSortOrder(val)} style={pillStyle(sortOrder===val)}>{label}</button>
          ))}
        </div>
      </div>

      {/* ── Feed ── */}
      <div style={{ flex:1, overflowY:'auto', padding:'20px 28px' }}>

        {/* Count */}
        {!loading && (
          <div style={{ fontSize:12, color:T.textTertiary, marginBottom:14 }}>
            <span style={{ fontWeight:600, color:T.textPrimary }}>{visible.length}</span> texte{visible.length!==1?'s':''} affiché{visible.length!==1?'s':''}
            {regulations.length !== visible.length && ` sur ${regulations.length}`}
          </div>
        )}

        {/* Loading skeletons */}
        {loading && [1,2,3,4].map(i => <CardSkeleton key={i} />)}

        {/* Empty state */}
        {!loading && visible.length === 0 && (
          <div style={{ textAlign:'center', padding:'60px 0', color:T.textTertiary }}>
            <Scale size={36} color={T.textDisabled} style={{ margin:'0 auto 14px' }} />
            <div style={{ fontSize:14, fontWeight:600, color:T.textSecondary }}>Aucun texte trouvé</div>
            <div style={{ fontSize:12, marginTop:4 }}>Modifiez les filtres ou actualisez la page.</div>
          </div>
        )}

        {/* Law cards */}
        <AnimatePresence initial={false}>
          {visible.map(reg => (
            <motion.div
              key={reg.id}
              initial={{ opacity:0, y:8 }}
              animate={{ opacity:1, y:0 }}
              exit={{ opacity:0, y:-6 }}
              transition={{ duration:0.22 }}
            >
              <LawCard
                regulation={reg}
                isActive={activeId === reg.id}
                onActivate={() => setActiveId(reg.id)}
                onClose={() => setActiveId(null)}
              />
            </motion.div>
          ))}
        </AnimatePresence>

        <div style={{ height:32 }} />
      </div>
    </div>
  );
}
