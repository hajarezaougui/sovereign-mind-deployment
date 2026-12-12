import { useCallback, useMemo } from 'react';
import ReactFlow, {
  Background,
  BackgroundVariant,
  Controls,
  ReactFlowProvider,
  type Edge,
  type Node,
  type NodeMouseHandler,
} from 'reactflow';

import { entities } from '@/mock/entities';
import { useStore } from '@/state/store';

import { computeRadialLayout } from './layout/radialLayout';
import { HoldingNode, SubsidiaryNode, InfrastructureNode, type EntityNodeData } from './nodes/EntityNodes';
import { MarketDependencyNode, RiskNode, FinancialExposureNode, type AnchorNodeData } from './nodes/AnchorNodes';
import { OperationalEdge } from './edges/OperationalEdge';
import { ExposureEdge } from './edges/ExposureEdge';
import { MarketEdge } from './edges/MarketEdge';
import type { EdgeImpactData } from './edges/edgeUtils';
import { relationships, type RelationshipKind } from './data/relationships';
import { ScanRing } from './overlays/ScanRing';
import { AnalysisOverlay } from './overlays/AnalysisOverlay';
import { useGraphHighlight } from './hooks/useGraphHighlight';
import { useGraphScan } from './hooks/useGraphScan';

// ─── React Flow type registry ────────────────────────────────────────────
const nodeTypes = {
  holding: HoldingNode,
  subsidiary: SubsidiaryNode,
  infrastructure: InfrastructureNode,
  marketDependency: MarketDependencyNode,
  risk: RiskNode,
  exposure: FinancialExposureNode,
};

const edgeTypes = {
  operational: OperationalEdge,
  exposure: ExposureEdge,
  market: MarketEdge,
  supply: ExposureEdge,
  financial: OperationalEdge,
};

const edgeTypeFor = (k: RelationshipKind): keyof typeof edgeTypes => {
  switch (k) {
    case 'operational':
      return 'operational';
    case 'exposure':
      return 'exposure';
    case 'market':
      return 'market';
    case 'supply':
      return 'supply';
    case 'financial':
      return 'financial';
  }
};

// ─── Deterministic per-entity decoration (sparkline + delta) ────────────
// We pre-compute one stable series per entity so the cards don't redraw
// random shapes on each re-render. The seed is the entity id.
function seededSeries(id: string, length = 12): number[] {
  let h = 0;
  for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) % 1000;
  const arr: number[] = [];
  let v = 40 + (h % 40);
  for (let i = 0; i < length; i++) {
    h = (h * 9301 + 49297) % 233280;
    v += (h / 233280 - 0.5) * 6;
    arr.push(Math.max(5, Math.min(100, v)));
  }
  return arr;
}

function seededDelta(id: string): number {
  let h = 0;
  for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) % 1000;
  return ((h % 600) - 300) / 100;
}

// ─── Inner graph (must run under ReactFlowProvider for hooks) ───────────
function HoldingGraphInner() {
  const impactedEntities = useStore((s) => s.impactedEntities);
  const edgeImpacts = useStore((s) => s.edgeImpacts);
  const selectedEntityId = useStore((s) => s.selectedEntityId);
  const selectEntity = useStore((s) => s.selectEntity);
  const hoverEntity = useStore((s) => s.hoverEntity);

  const layout = useMemo(() => computeRadialLayout(), []);
  const highlight = useGraphHighlight();
  const scan = useGraphScan();

  // ─── Nodes ────────────────────────────────────────────────────────────
  const nodes: Node<EntityNodeData | AnchorNodeData>[] = useMemo(() => {
    return layout.map(({ id, position, kind, entity, anchor }) => {
      const focused = highlight.isFocused(id);
      const connected = highlight.isConnected(id);
      const dimmed = highlight.shouldDim(id);
      const impact = impactedEntities[id];

      const baseData = {
        impactSeverity: impact?.severity ?? anchor?.baseSeverity,
        selected: focused,
        dimmed,
        highlighted: connected && !focused,
        scanning: scan.scanningNodeIds.has(id),
      };

      if (kind === 'anchor' && anchor) {
        const data: AnchorNodeData = {
          anchor,
          ...baseData,
        };
        return {
          id,
          position,
          type:
            anchor.kind === 'market'
              ? 'marketDependency'
              : anchor.kind === 'risk'
              ? 'risk'
              : 'exposure',
          data,
          selected: focused,
          draggable: false,
        };
      }

      // entity node
      const e = entity!;
      const data: EntityNodeData = {
        entity: e,
        spark: seededSeries(e.id),
        delta: seededDelta(e.id),
        riskSeverity: impact?.severity,
        ...baseData,
      };
      const type = e.level === 0 ? 'holding' : e.level === 1 ? 'subsidiary' : 'infrastructure';
      return {
        id,
        position,
        type,
        data,
        selected: focused,
        draggable: true,
      };
    });
  }, [layout, impactedEntities, highlight, scan]);

  // ─── Edges ────────────────────────────────────────────────────────────
  const edges: Edge<EdgeImpactData>[] = useMemo(() => {
    const result: Edge<EdgeImpactData>[] = [];

    // Ownership edges (always operational, solid)
    entities.forEach((e) => {
      if (!e.parentId) return;
      const id = `${e.parentId}->${e.id}`;
      const impact = edgeImpacts[id];
      const isFocused = highlight.focusId
        ? e.id === highlight.focusId || e.parentId === highlight.focusId
        : false;
      result.push({
        id,
        source: e.parentId,
        target: e.id,
        type: 'operational',
        data: {
          impacted: impact,
          highlighted: isFocused,
          dimmed: Boolean(
            highlight.focusId && !isFocused && (highlight.shouldDim(e.id) || highlight.shouldDim(e.parentId)),
          ),
        },
      });
    });

    // Declared relationships (anchors, supply, financial, exposure)
    relationships.forEach((r) => {
      const id = `${r.from}->${r.to}`;
      const impact = edgeImpacts[id] ?? edgeImpacts[`${r.to}->${r.from}`];
      const isFocused = highlight.focusId
        ? r.from === highlight.focusId || r.to === highlight.focusId
        : false;
      result.push({
        id,
        source: r.from,
        target: r.to,
        type: edgeTypeFor(r.kind),
        data: {
          impacted: impact,
          highlighted: isFocused,
          dimmed: Boolean(
            highlight.focusId && !isFocused && (highlight.shouldDim(r.from) || highlight.shouldDim(r.to)),
          ),
        },
      });
    });

    return result;
  }, [edgeImpacts, highlight]);

  // ─── Handlers ─────────────────────────────────────────────────────────
  const handleNodeClick: NodeMouseHandler = useCallback(
    (_e, node) => {
      // Anchor nodes are non-selectable in detail card — but still focusable
      selectEntity(node.id);
    },
    [selectEntity],
  );

  const handleNodeMouseEnter: NodeMouseHandler = useCallback(
    (_e, node) => {
      if (selectedEntityId) return; // selection wins
      hoverEntity(node.id);
    },
    [hoverEntity, selectedEntityId],
  );

  const handleNodeMouseLeave: NodeMouseHandler = useCallback(() => {
    if (selectedEntityId) return;
    hoverEntity(null);
  }, [hoverEntity, selectedEntityId]);

  const handlePaneClick = useCallback(() => {
    selectEntity(null);
    hoverEntity(null);
  }, [selectEntity, hoverEntity]);

  return (
    <div className="w-full h-full relative">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        edgeTypes={edgeTypes}
        onNodeClick={handleNodeClick}
        onNodeMouseEnter={handleNodeMouseEnter}
        onNodeMouseLeave={handleNodeMouseLeave}
        onPaneClick={handlePaneClick}
        fitView
        fitViewOptions={{ padding: 0.18, maxZoom: 1 }}
        minZoom={0.35}
        maxZoom={1.4}
        proOptions={{ hideAttribution: true }}
        nodesConnectable={false}
        edgesFocusable={false}
        zoomOnDoubleClick={false}
        defaultEdgeOptions={{ type: 'operational' }}
      >
        <Background variant={BackgroundVariant.Dots} gap={28} size={1} color="rgba(20,22,28,0.05)" />
        <Controls showInteractive={false} position="bottom-right" className="!bottom-4 !right-4" />
      </ReactFlow>

      {/* Floating overlays — outside ReactFlow but inside the provider */}
      <AnalysisOverlay />
      <ScanRing origin={scan.origin} scanId={scan.scanId} />
    </div>
  );
}

/**
 * HoldingGraph — public entry point. Wraps the inner graph in a
 * ReactFlowProvider so the overlays can use `useReactFlow()` to project
 * graph coordinates into screen space (needed by ScanRing).
 */
export function HoldingGraph() {
  return (
    <ReactFlowProvider>
      <HoldingGraphInner />
    </ReactFlowProvider>
  );
}
