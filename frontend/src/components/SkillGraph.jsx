import React, { useState, useEffect } from 'react';
import { Network, Sparkles, Zap, RotateCcw } from 'lucide-react';
import { ROLE_DETAILS } from '../data/mockData';
import { useTheme } from '../context/ThemeContext';
import { fetchSkillGraph } from '../services/api';

const LEGACY_MAP = {
  'Data Scientist': 'ds_ai',
  'Full Stack Developer': 'fullstack',
  'DevOps / Cloud Engineer': 'cloud_devops',
};

export default function SkillGraph({ selectedRole }) {
  const { isDark } = useTheme();
  const [nodes, setNodes] = useState([]);
  const [edges, setEdges] = useState([]);
  const [selectedNode, setSelectedNode] = useState(null);
  const [centerState, setCenterState] = useState({ role: selectedRole, skill: '' });
  const [loadedKey, setLoadedKey] = useState('');

  const centerSkill = centerState.role === selectedRole ? centerState.skill : '';
  const setCenterSkill = (skill) => setCenterState({ role: selectedRole, skill });
  const requestKey = `${selectedRole}::${centerSkill}`;
  const isLoading = loadedKey !== requestKey;

  useEffect(() => {
    let isMounted = true;
    fetchSkillGraph(selectedRole, centerSkill)
      .then((data) => {
        if (!isMounted) return;
        const nextNodes = data?.nodes || [];
        setNodes(nextNodes);
        setEdges(data?.edges || []);
        setSelectedNode(nextNodes[0] || null);
        setLoadedKey(requestKey);
      })
      .catch(() => {
        if (!isMounted) return;
        const fallbackKey = LEGACY_MAP[selectedRole] || selectedRole;
        const roleData = ROLE_DETAILS[fallbackKey] || ROLE_DETAILS.ds_ai;
        const nextNodes = roleData.graphNodes || [];
        setNodes(nextNodes);
        setEdges(roleData.graphEdges || []);
        setSelectedNode(nextNodes[0] || null);
        setLoadedKey(requestKey);
      });

    return () => {
      isMounted = false;
    };
  }, [selectedRole, centerSkill, requestKey]);

  // Find connected edges and neighbors
  const connectedEdges = edges.filter(
    (e) => selectedNode && (e.from === selectedNode.id || e.to === selectedNode.id)
  );

  const neighborIds = connectedEdges.map((e) => 
    e.from === selectedNode?.id ? e.to : e.from
  );

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Header */}
      <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-navy-900 border border-surface-border dark:border-navy-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-xl transition-colors duration-200">
        <div>
          <div className="flex items-center gap-2 text-brand-purple text-xs font-bold uppercase tracking-wider mb-2">
            <Network className="w-4 h-4" />
            Unique Feature #2
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Demand-Weighted Skill Graph
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1 max-w-xl">
            In modern engineering, individual skills are rarely evaluated alone. Click any node to see co-occurrence weights and cluster relationships demanded together by employers.
          </p>
        </div>

        <div className="flex items-center gap-2 p-3.5 rounded-2xl bg-purple-50 dark:bg-navy-850 border border-purple-200/60 dark:border-navy-700 text-xs text-brand-purple dark:text-brand-violet font-medium">
          <Sparkles className="w-4 h-4 shrink-0 text-brand-purple" />
          <span>Interactive canvas: Node radius reflects market demand weight</span>
        </div>
      </div>

      {/* Main Canvas & Detail Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Interactive SVG Network Canvas (Blue & Purple Aesthetics) */}
        <div className="lg:col-span-2 rounded-3xl bg-white dark:bg-navy-950 border border-surface-border dark:border-navy-800 p-4 relative overflow-hidden flex items-center justify-center min-h-[440px] shadow-xl transition-colors duration-200">
          {/* Subtle grid pattern background with soft blue/purple dots */}
          <div className="absolute inset-0 opacity-20 dark:opacity-15 bg-[radial-gradient(#4f46e5_1.2px,transparent_1.2px)] [background-size:18px_18px]"></div>
          
          <svg className="w-full h-full min-h-[400px] z-10" viewBox="0 0 550 400">
            {/* Draw Edges */}
            {edges.map((edge, idx) => {
              const sourceNode = nodes.find((n) => n.id === edge.from);
              const targetNode = nodes.find((n) => n.id === edge.to);
              if (!sourceNode || !targetNode) return null;

              const isHighlighted =
                selectedNode &&
                (edge.from === selectedNode.id || edge.to === selectedNode.id);

              return (
                <g key={idx}>
                  <line
                    x1={sourceNode.x}
                    y1={sourceNode.y}
                    x2={targetNode.x}
                    y2={targetNode.y}
                    stroke={
                      isHighlighted 
                        ? (isDark ? '#818cf8' : '#4f46e5') 
                        : (isDark ? '#1c2846' : '#cbd5e1')
                    }
                    strokeWidth={isHighlighted ? 3 : 1.5}
                    strokeDasharray={isHighlighted ? 'none' : '4 4'}
                    className="transition-all duration-300"
                  />
                  {isHighlighted && (
                    <text
                      x={(sourceNode.x + targetNode.x) / 2}
                      y={(sourceNode.y + targetNode.y) / 2 - 6}
                      fill={isDark ? '#a78bfa' : '#4338ca'}
                      fontSize="9"
                      fontWeight="bold"
                      textAnchor="middle"
                    >
                      {edge.strength}%
                    </text>
                  )}
                </g>
              );
            })}

            {/* Draw Nodes */}
            {nodes.map((node) => {
              const isSelected = selectedNode?.id === node.id;
              const isNeighbor = neighborIds.includes(node.id);
              const radius = 22 + (node.weight - 70) * 0.3; // scale size with demand weight

              return (
                <g
                  key={node.id}
                  className="cursor-pointer transition-transform duration-200"
                  onClick={() => setSelectedNode(node)}
                >
                  {/* Glow circle if active */}
                  {isSelected && (
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={radius + 8}
                      fill="none"
                      stroke={isDark ? '#818cf8' : '#4f46e5'}
                      strokeWidth="2.5"
                      className="animate-pulse"
                    />
                  )}

                  {/* Main Node Body */}
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={radius}
                    fill={
                      isSelected
                        ? (isDark ? '#4f46e5' : '#3b82f6')
                        : isNeighbor
                        ? (isDark ? '#1a233d' : '#e0e7ff')
                        : (isDark ? '#0e1629' : '#f8fafc')
                    }
                    stroke={
                      isSelected
                        ? (isDark ? '#a78bfa' : '#1d4ed8')
                        : isNeighbor
                        ? (isDark ? '#6366f1' : '#818cf8')
                        : (isDark ? '#263457' : '#cbd5e1')
                    }
                    strokeWidth={isSelected ? 3 : isNeighbor ? 2 : 1.5}
                  />

                  {/* Node Label */}
                  <text
                    x={node.x}
                    y={node.y + 4}
                    textAnchor="middle"
                    fill={
                      isSelected
                        ? '#ffffff'
                        : isDark
                        ? '#e2e8f0'
                        : '#1e293b'
                    }
                    fontSize="10"
                    fontWeight={isSelected ? 'bold' : '600'}
                    className="select-none pointer-events-none"
                  >
                    {node.label}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Node Intelligence Inspector Card */}
        <div className="p-6 rounded-3xl bg-white dark:bg-navy-900 border border-surface-border dark:border-navy-800 flex flex-col justify-between shadow-xl transition-colors duration-200">
          <div>
            <div className="flex items-center justify-between border-b border-surface-border dark:border-navy-800 pb-4 mb-4">
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Skill Inspector</span>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-blue-500/10 text-brand-blue dark:text-brand-violet border border-blue-500/30">
                Demand: {selectedNode?.weight || 85}%
              </span>
            </div>

            {selectedNode ? (
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                      {selectedNode.label}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                      Category: <strong className="text-slate-700 dark:text-slate-200">{selectedNode.category}</strong>
                      {selectedNode.demand ? ` • ${selectedNode.demand.toLocaleString()} mentions` : ''}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    {centerSkill && (
                      <button
                        type="button"
                        onClick={() => setCenterSkill('')}
                        title="Reset to role view"
                        className="p-1.5 rounded-lg border border-surface-border dark:border-navy-800 text-slate-500 hover:text-brand-blue dark:hover:text-white transition-colors"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                      </button>
                    )}
                    {selectedNode.id !== centerSkill && (
                      <button
                        type="button"
                        onClick={() => setCenterSkill(selectedNode.id)}
                        className="px-2.5 py-1 rounded-lg bg-blue-500/10 hover:bg-blue-500/20 text-brand-blue dark:text-brand-violet text-[11px] font-bold transition-colors"
                      >
                        Focus
                      </button>
                    )}
                  </div>
                </div>

                {/* Connected Pairings */}
                <div>
                  <h4 className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2 flex items-center gap-1.5">
                    <Zap className="w-3.5 h-3.5 text-brand-purple" />
                    Top Skill Co-Occurrences:
                  </h4>
                  <div className="space-y-2">
                    {connectedEdges.map((edge, idx) => {
                      const otherId = edge.from === selectedNode.id ? edge.to : edge.from;
                      const otherNode = nodes.find((n) => n.id === otherId);
                      return (
                        <div
                          key={idx}
                          onClick={() => otherNode && setSelectedNode(otherNode)}
                          className="flex items-center justify-between p-3 rounded-xl bg-surface-subtle dark:bg-navy-950 border border-surface-border dark:border-navy-800 hover:border-brand-indigo/50 cursor-pointer text-xs transition-colors"
                        >
                          <span className="text-slate-800 dark:text-white font-semibold">{otherNode?.label}</span>
                          <span className="text-brand-indigo dark:text-brand-violet font-mono font-bold">
                            {edge.co_occurrence ? `${edge.co_occurrence} jobs (${edge.strength}%)` : `${edge.strength}% Pairing`}
                          </span>
                        </div>
                      );
                    })}
                    {!isLoading && connectedEdges.length === 0 && (
                      <p className="text-[11px] text-slate-400">Click "Focus" to load companion co-occurrences for this skill.</p>
                    )}
                  </div>
                </div>
              </div>
            ) : (
              <p className="text-xs text-slate-400">{isLoading ? 'Loading skill graph...' : 'Select a node to inspect relationships.'}</p>
            )}
          </div>

          <div className="mt-6 pt-4 border-t border-surface-border dark:border-navy-800 text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
            💡 Demonstrating these paired skills together in one cohesive portfolio project increases recruiter screening success by 2.4x.
          </div>
        </div>

      </div>

    </div>
  );
}
