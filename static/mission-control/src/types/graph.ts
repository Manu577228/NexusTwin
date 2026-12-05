export interface GraphNode {
  id: string;
  label: string;
  team: string;
  type: string;
}

export interface GraphEdge {
  source: string;
  target: string;
}

export interface ImpactRank {
  id: string;
  label: string;
  directDependents: number;
  affectedNodes: number;
}

export interface GraphSnapshot {
  schemaVersion: string;
  source: string;
  organization: string;
  generatedAt: string;
  nodes: GraphNode[];
  edges: GraphEdge[];
  metrics: {
    totalNodes: number;
    totalDependencies: number;
    hasCycle: boolean;
    totalTeams: number;
  };
  impactRanking: ImpactRank[];
}

export interface ImpactResult {
  source: GraphNode;
  affected: (GraphNode & { distance: number })[];
  affectedTeams: string[];
  metrics: {
    directDependents: number;
    blastRadius: number;
    cascadeDepth: number;
    impactPercentage: number;
  };
  interpretation: string;
  sourceType: string;
}
