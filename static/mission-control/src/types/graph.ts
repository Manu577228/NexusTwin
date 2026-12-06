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
