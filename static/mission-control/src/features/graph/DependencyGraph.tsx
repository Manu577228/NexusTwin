import { useMemo } from 'react';

import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  MarkerType
} from '@xyflow/react';

import type { Node, Edge } from '@xyflow/react';

import '@xyflow/react/dist/style.css';

import type {
  GraphSnapshot,
  ImpactResult
} from '../../types/graph';

interface Props {
  snapshot: GraphSnapshot;
  impact: ImpactResult | null;
  selectedId: string | null;
  onSelect: (id: string) => void;
}

const positions: Record<string, { x: number; y: number }> = {
  'PAY-101': { x: 40, y: 20 },
  'INF-401': { x: 340, y: 20 },
  'CHK-201': { x: 40, y: 160 },
  'FRD-301': { x: 340, y: 160 },
  'QA-502': { x: 40, y: 300 },
  'QA-501': { x: 340, y: 300 },
  'REL-601': { x: 190, y: 440 }
};

export default function DependencyGraph({
  snapshot,
  impact,
  selectedId,
  onSelect
}: Props) {

  const affected = useMemo(
    () => new Set(
      impact?.affected.map(node => node.id) ?? []
    ),
    [impact]
  );

  const nodes: Node[] = useMemo(
    () => snapshot.nodes.map((node, index) => {
      const selected = node.id === selectedId;
      const impacted = affected.has(node.id);

      const color = selected
        ? '#ef4444'
        : impacted
          ? '#f59e0b'
          : '#8b5cf6';

      return {
        id: node.id,
        position: positions[node.id] ?? {
          x: (index % 3) * 280,
          y: Math.floor(index / 3) * 140
        },
        data: {
          label: (
            <div>
              <small>{node.id}</small>
              <strong>{node.label}</strong>
              <span>{node.team}</span>
            </div>
          )
        },
        style: {
          width: 220,
          padding: 14,
          borderRadius: 12,
          background: '#111b2e',
          border: `2px solid ${color}`,
          color: '#f1f5f9'
        },
        draggable: false
      };
    }),
    [snapshot, affected, selectedId]
  );

  const edges: Edge[] = useMemo(
    () => snapshot.edges.map(edge => {
      const active = Boolean(impact) && (
        edge.source === selectedId ||
        affected.has(edge.source)
      );

      const color = active
        ? '#f59e0b'
        : '#64748b';

      return {
        id: `${edge.source}-${edge.target}`,
        source: edge.source,
        target: edge.target,
        animated: active,
        markerEnd: {
          type: MarkerType.ArrowClosed,
          color
        },
        style: {
          stroke: color,
          strokeWidth: active ? 2.5 : 1.5
        }
      };
    }),
    [snapshot, affected, impact, selectedId]
  );

  return (
    <div className="dependency-graph">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodeClick={(_, node) => onSelect(node.id)}
        fitView
        minZoom={0.2}
        maxZoom={2}
        nodesConnectable={false}
        forceColorMode="dark"
      >
        <Background color="#334155" gap={24} />
        <Controls />
        <MiniMap pannable zoomable />
      </ReactFlow>
    </div>
  );
}
