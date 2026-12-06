/*
 *  ╔══════════════════════════════════════════════════════════════════╗
 *  ║                                                                  ║
 *  ║   ███╗   ███╗ █████╗ ███╗   ██╗██╗   ██╗                         ║
 *  ║   ████╗ ████║██╔══██╗████╗  ██║██║   ██║                         ║
 *  ║   ██╔████╔██║███████║██╔██╗ ██║██║   ██║                         ║
 *  ║   ██║╚██╔╝██║██╔══██║██║╚██╗██║██║   ██║                         ║
 *  ║   ██║ ╚═╝ ██║██║  ██║██║ ╚████║╚██████╔╝                         ║
 *  ║   ╚═╝     ╚═╝╚═╝  ╚═╝╚═╝  ╚═══╝ ╚═════╝                          ║
 *  ║                                                                  ║
 *  ║                    PERSONAL PORTFOLIO                            ║
 *  ║                    Designed & Developed                          ║
 *  ║                                                                  ║
 *  ╠══════════════════════════════════════════════════════════════════╣
 *  ║                                                                  ║
 *  ║ AUTHOR    : Manu Bharadwaj                                       ║
 *  ║ GITHUB    : https://github.com/Manu577228                        ║
 *  ║ YOUTUBE   : https://www.youtube.com/@code-with-Bharadwaj         ║
 *  ║ PORTFOLIO : https://manu-bharadwaj-portfolio.vercel.app/         ║
 *  ║                                                                  ║
 *  ║ © 2026 Manu Bharadwaj. All rights reserved.                      ║
 *  ║                                                                  ║
 *  ╚══════════════════════════════════════════════════════════════════╝
 */

import {
  useEffect, useMemo, useState
} from 'react';

import {
  ReactFlow, Background, MiniMap, Panel, useReactFlow,
  MarkerType, Handle, Position,
  BackgroundVariant
} from '@xyflow/react';

import type {
  Node, Edge, NodeProps
} from '@xyflow/react';



import {
  Network, ArrowRight, ArrowDown, Box,
  AlertTriangle, CheckCircle2, Layers, Plus, Minus, Maximize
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

function TwinControls({ reducedMotion }: { reducedMotion: boolean }) {
  const { zoomIn, zoomOut, fitView } = useReactFlow();
  const duration = reducedMotion ? 0 : 220;
  return <Panel position="top-left" className="atlas-graph-controls">
    <button type="button" aria-label="Zoom in" title="Zoom in" onClick={() => void zoomIn({ duration })}><Plus size={19}/></button>
    <button type="button" aria-label="Zoom out" title="Zoom out" onClick={() => void zoomOut({ duration })}><Minus size={19}/></button>
    <button type="button" aria-label="Fit graph to view" title="Fit graph to view" onClick={() => void fitView({ padding: .18, duration })}><Maximize size={18}/></button>
  </Panel>;
}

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
        width: WIDTH,
        height: HEIGHT,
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

      const color = active ? '#a82024' : '#5b5954';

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
          strokeWidth: active ? 3 : 2.2,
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
            forceColorMode="light"
          >
            <Background
              variant={BackgroundVariant.Dots}
              gap={24}
              size={1}
              color="#bcb8ac"
            />

            <TwinControls reducedMotion={reducedMotion}/>

            <MiniMap
              position="bottom-right"
              className="atlas-minimap"
              style={{ width: 160, height: 105, background: "#fffefa" }}
              bgColor="#fffefa"
              nodeStrokeColor="#191919"
              nodeStrokeWidth={2}
              pannable
              zoomable
              nodeColor={node =>
                node.id === impact?.source.id ? '#a82024' :
                affected.has(node.id) ? '#8d5350' : '#595959'
              }
              maskColor="#d3d0c540"
              maskStrokeColor="#a82024"
              maskStrokeWidth={2}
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
