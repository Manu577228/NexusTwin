import {
  useEffect, useMemo, useState
} from 'react';

import {
  ReactFlow, Background, Controls, MiniMap,
  MarkerType, Handle, Position,
  BackgroundVariant
} from '@xyflow/react';

import type {
  Node, Edge, NodeProps
} from '@xyflow/react';



import {
  Network, ArrowRight, ArrowDown, Box,
  AlertTriangle, CheckCircle2, Layers
} from 'lucide-react';

import type {
  GraphSnapshot, ImpactResult, GraphNode
} from '../../types/graph';

import '@xyflow/react/dist/style.css';



const WIDTH = 240;
const HEIGHT = 100;

type Direction = 'RIGHT' | 'DOWN';

type TwinNode = Node<{
  component: GraphNode;
  state: 'healthy' | 'affected' | 'disrupted';
  direction: Direction;
  selected: boolean;
}, 'twin'>;

interface Props {
  snapshot: GraphSnapshot;
  impact: ImpactResult | null;
  selectedId: string | null;
  onSelect: (id: string) => void;
}

function TwinNodeView({ data }: NodeProps<TwinNode>) {
  const horizontal = data.direction === 'RIGHT';

  const Icon =
    data.state === 'disrupted' ? AlertTriangle :
    data.state === 'affected' ? Layers : Box;

  return (
    <div className={`twin-node ${data.state} ${
      data.selected ? 'twin-selected' : ''
    }`}>
      <Handle
        type="target"
        id="in"
        position={horizontal ? Position.Left : Position.Top}
        isConnectable={false}
      />

      <div className="twin-node-top">
        <div className="twin-node-icon">
          <Icon size={17}/>
        </div>

        <div className="twin-node-copy">
          <small>{data.component.id}</small>
          <strong title={data.component.label}>
            {data.component.label}
          </strong>
        </div>
      </div>

      <div className="twin-node-bottom">
        <span title={data.component.team}>
          {data.component.team}
        </span>
        <span className="twin-node-status">
          <i/>
          {data.state}
        </span>
      </div>

      <Handle
        type="source"
        id="out"
        position={horizontal ? Position.Right : Position.Bottom}
        isConnectable={false}
      />
    </div>
  );
}

const nodeTypes = { twin: TwinNodeView };

export default function DependencyGraph({
  snapshot, impact, selectedId, onSelect
}: Props) {
  const [direction, setDirection] =
    useState<Direction>('RIGHT');

  const [layout, setLayout] = useState<{
    key: string;
    positions: Record<string, { x: number; y: number }>;
    fallback: boolean;
  } | null>(null);

  const [reducedMotion, setReducedMotion] = useState(
    () => window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches
  );

  useEffect(() => {
    const query = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    );

    const update = () => setReducedMotion(query.matches);

    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  const validEdges = useMemo(() => {
    const ids = new Set(snapshot.nodes.map(node => node.id));

    return snapshot.edges.filter(edge =>
      ids.has(edge.source) && ids.has(edge.target)
    );
  }, [snapshot.nodes, snapshot.edges]);

  const layoutKey = useMemo(() =>
    JSON.stringify({
      direction,
      nodes: snapshot.nodes.map(node => node.id),
      edges: validEdges
    }), [direction, snapshot.nodes, validEdges]
  );

  useEffect(() => {
    let cancelled = false;

    async function arrange() {
      try {
        
        const { default: ELK } = await import(
          'elkjs/lib/elk.bundled.js'
        );

        const elk = new ELK();

        const result = await elk.layout({
          id: 'organization',
          layoutOptions: {
            'elk.algorithm': 'layered',
            'elk.direction': direction,
            'elk.spacing.nodeNode': '65',
            'elk.layered.spacing.nodeNodeBetweenLayers': '120',
            'elk.layered.crossingMinimization.strategy': 'LAYER_SWEEP'
          },

          children: snapshot.nodes.map(node => ({
            id: node.id,
            width: WIDTH,
            height: HEIGHT
          })),

          edges: validEdges.map((edge, index) => ({
            id: `dependency-${index}`,
            sources: [edge.source],
            targets: [edge.target]
          }))
        });

        const positions = Object.fromEntries(
          (result.children ?? []).map(node => [
            node.id,
            {
              x: node.x ?? 0,
              y: node.y ?? 0
            }
          ])
        );

        if (!cancelled) {
          setLayout({
            key: layoutKey,
            positions,
            fallback: false
          });
        }
      } catch {
        if (!cancelled) {
          const positions = Object.fromEntries(
            snapshot.nodes.map((node, index) => [
              node.id,
              {
                x: (index % 3) * 340,
                y: Math.floor(index / 3) * 170
              }
            ])
          );

          setLayout({
            key: layoutKey,
            positions,
            fallback: true
          });
        }
      }
    }

    void arrange();

    return () => { cancelled = true; };
  }, [snapshot.nodes, validEdges, direction, layoutKey]);

  const affected = useMemo(
    () => new Set(impact?.affected.map(node => node.id) ?? []),
    [impact]
  );

  const nodes: TwinNode[] = useMemo(() =>
    snapshot.nodes.map(component => {
      const state =
        component.id === impact?.source.id ? 'disrupted' :
        affected.has(component.id) ? 'affected' : 'healthy';

      return {
        id: component.id,
        type: 'twin',
        position: layout?.positions[component.id] ?? { x: 0, y: 0 },
        data: {
          component,
          state,
          direction,
          selected: selectedId === component.id
        },
        style: {
          width: WIDTH,
          height: HEIGHT
        },
        draggable: false
      };
    }), [snapshot.nodes, layout, direction, selectedId, affected, impact]
  );

  const edges: Edge[] = useMemo(() =>
    validEdges.map((edge, index) => {
      const active = Boolean(impact) &&
        (
          edge.source === impact?.source.id ||
          affected.has(edge.source)
        ) &&
        (
          affected.has(edge.target) ||
          edge.target === impact?.source.id
        );

      const color = active ? '#fb7185' : '#64748b';

      return {
        id: `${index}-${edge.source}-${edge.target}`,
        source: edge.source,
        target: edge.target,
        sourceHandle: 'out',
        targetHandle: 'in',
        type: 'smoothstep',
        animated: active && !reducedMotion,
        markerEnd: {
          type: MarkerType.ArrowClosed,
          color,
          width: 18,
          height: 18
        },
        style: {
          stroke: color,
          strokeWidth: active ? 2.8 : 1.8,
          opacity: impact && !active ? 0.55 : 1
        }
      };
    }), [validEdges, affected, impact, reducedMotion]
  );

  const ready = layout?.key === layoutKey;

  return (
    <section className="twin-workspace">
      <div className="twin-toolbar">
        <div className="twin-toolbar-title">
          <Network size={18}/>
          <div>
            <strong>Organizational topology</strong>
            <small>
              {nodes.length} components · {edges.length} links
            </small>
          </div>
        </div>

        <div className="layout-switch" aria-label="Graph orientation">
          <button
            title="Horizontal layout"
            aria-label="Horizontal layout"
            aria-pressed={direction === 'RIGHT'}
            className={direction === 'RIGHT' ? 'chosen' : ''}
            onClick={() => setDirection('RIGHT')}
          >
            <ArrowRight size={17}/>
          </button>

          <button
            title="Vertical layout"
            aria-label="Vertical layout"
            aria-pressed={direction === 'DOWN'}
            className={direction === 'DOWN' ? 'chosen' : ''}
            onClick={() => setDirection('DOWN')}
          >
            <ArrowDown size={17}/>
          </button>
        </div>
      </div>

      <div className="dependency-graph">
        {!ready ? (
          <div className="twin-loading" role="status">
            <div className="nexus-spinner"/>
            Computing dependency layout...
          </div>
        ) : nodes.length === 0 ? (
          <div className="twin-loading">
            No components available.
          </div>
        ) : (
          <ReactFlow
            key={layoutKey}
            nodes={nodes}
            edges={edges}
            nodeTypes={nodeTypes}
            onNodeClick={(_, node) => onSelect(node.id)}
            fitView
            fitViewOptions={{ padding: 0.18 }}
            minZoom={0.05}
            maxZoom={2}
            nodesConnectable={false}
            nodesDraggable={false}
            elementsSelectable={true}
            forceColorMode="dark"
          >
            <Background
              variant={BackgroundVariant.Dots}
              gap={24}
              size={1}
              color="#293247"
            />

            <Controls showInteractive={false}/>

            <MiniMap
              pannable
              zoomable
              nodeColor={node =>
                node.id === impact?.source.id ? '#fb7185' :
                affected.has(node.id) ? '#f59e0b' : '#818cf8'
              }
              maskColor="#050711aa"
            />
          </ReactFlow>
        )}
      </div>

      <div className="twin-legend">
        <span><i className="legend-healthy"/>Healthy</span>
        <span><i className="legend-affected"/>Affected</span>
        <span><i className="legend-disrupted"/>Disrupted</span>
        <span className="legend-hint">
          <CheckCircle2 size={13}/>
          {layout?.fallback ? 'Fallback layout' : 'Automatic layout'}
        </span>
      </div>
    </section>
  );
}
