import { motion } from 'motion/react';
import { Language, SimulationStep, TreeState } from '../../types/simulation';

interface Props {
  step: SimulationStep<TreeState>;
  language: Language;
}

interface PositionedNode {
  id: string;
  value: number;
  x: number;
  y: number;
  parentX?: number;
  parentY?: number;
  isLeftChild?: boolean;
}

function computeTreeLayout(tree: TreeState): {
  nodes: PositionedNode[];
  width: number;
  height: number;
} {
  if (!tree.rootId || !tree.nodes[tree.rootId]) {
    return { nodes: [], width: 520, height: 280 };
  }

  const placed: PositionedNode[] = [];
  let inorderCounter = 0;
  let maxDepth = 0;

  const horizontalSpacing = 64;
  const verticalSpacing = 74;
  const paddingX = 48;
  const paddingY = 44;

  // Assign x by inorder index, y by depth (guarantees zero horizontal overlaps)
  const coords: Record<string, { x: number; y: number }> = {};

  function assignInorder(nodeId: string | null, depth: number) {
    if (!nodeId || !tree.nodes[nodeId]) return;
    const node = tree.nodes[nodeId];
    maxDepth = Math.max(maxDepth, depth);
    assignInorder(node.left, depth + 1);
    coords[nodeId] = {
      x: paddingX + inorderCounter * horizontalSpacing,
      y: paddingY + depth * verticalSpacing,
    };
    inorderCounter += 1;
    assignInorder(node.right, depth + 1);
  }

  assignInorder(tree.rootId, 0);

  function collect(
    nodeId: string | null,
    parentId?: string,
    isLeftChild?: boolean
  ) {
    if (!nodeId || !tree.nodes[nodeId]) return;
    const node = tree.nodes[nodeId];
    const pos = coords[nodeId];
    const pPos = parentId ? coords[parentId] : undefined;
    placed.push({
      id: node.id,
      value: node.value,
      x: pos.x,
      y: pos.y,
      parentX: pPos?.x,
      parentY: pPos?.y,
      isLeftChild,
    });
    collect(node.left, nodeId, true);
    collect(node.right, nodeId, false);
  }

  collect(tree.rootId);

  const width = Math.max(520, paddingX * 2 + Math.max(0, inorderCounter - 1) * horizontalSpacing);
  const height = Math.max(260, paddingY * 2 + maxDepth * verticalSpacing + 20);

  return { nodes: placed, width, height };
}

export function TreeVisualizer({ step, language }: Props) {
  const tree = step.state;
  const { nodes, width, height } = computeTreeLayout(tree);

  if (nodes.length === 0) {
    return (
      <div className="py-16 text-center font-mono text-xs text-slate-400 dark:text-slate-500">
        {language === 'id' ? 'Tree kosong (ROOT = NULL)' : 'Empty Tree (ROOT = NULL)'}
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center py-4 px-4 select-none">
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        className="overflow-visible"
      >
        {/* Edges */}
        {nodes.map((node) => {
          if (node.parentX === undefined || node.parentY === undefined) {
            return null;
          }
          const isPathActive =
            step.visitedIds?.includes(node.id) ||
            step.activeId === node.id ||
            step.foundId === node.id;

          return (
            <g key={`edge-${node.id}`}>
              <motion.line
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                x1={node.parentX}
                y1={node.parentY}
                x2={node.x}
                y2={node.y}
                strokeWidth={isPathActive ? 2.5 : 1.75}
                className={
                  step.foundId === node.id
                    ? 'stroke-[#65A30D] dark:stroke-[#C8FF4C]'
                    : isPathActive
                      ? 'stroke-sky-500'
                      : 'stroke-slate-300 dark:stroke-white/20'
                }
              />
              {/* L / R tiny branch label */}
              <text
                x={(node.parentX + node.x) / 2 + (node.isLeftChild ? -9 : 9)}
                y={(node.parentY + node.y) / 2 - 4}
                textAnchor="middle"
                className="fill-slate-400 dark:fill-slate-500 text-[9px] font-mono"
              >
                {node.isLeftChild ? 'L' : 'R'}
              </text>
            </g>
          );
        })}

        {/* Nodes */}
        {nodes.map((node) => {
          const isRoot = node.id === tree.rootId;
          const isFound = step.foundId === node.id;
          const isActive = step.activeId === node.id;
          const isVisited = step.visitedIds?.includes(node.id);

          let circleClass =
            'fill-white dark:fill-[#161B22] stroke-slate-300 dark:stroke-white/25';
          let textClass = 'fill-slate-900 dark:fill-slate-100';

          if (isFound) {
            circleClass =
              'fill-[#ECFCCB] dark:fill-[#1E2A12] stroke-[#65A30D] dark:stroke-[#C8FF4C]';
            textClass = 'fill-[#1A2E05] dark:fill-[#C8FF4C]';
          } else if (isActive) {
            circleClass = 'fill-sky-50 dark:fill-sky-950 stroke-sky-500';
            textClass = 'fill-sky-800 dark:fill-sky-300';
          } else if (isVisited) {
            circleClass =
              'fill-slate-100 dark:fill-[#1B222C] stroke-sky-400/70 dark:stroke-sky-400/60';
          }

          return (
            <motion.g
              key={node.id}
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              style={{ transformOrigin: `${node.x}px ${node.y}px` }}
            >
              {isRoot && (
                <text
                  x={node.x}
                  y={node.y - 28}
                  textAnchor="middle"
                  className="fill-[#4D7C0F] dark:fill-[#C8FF4C] text-[10px] font-mono font-semibold tracking-wider"
                >
                  ROOT
                </text>
              )}

              <circle
                cx={node.x}
                cy={node.y}
                r={21}
                strokeWidth={isFound || isActive ? 2.5 : 1.75}
                className={`transition-colors duration-150 ${circleClass}`}
              />
              <text
                x={node.x}
                y={node.y + 5}
                textAnchor="middle"
                className={`text-sm font-mono font-bold tabular-nums ${textClass}`}
              >
                {node.value}
              </text>
            </motion.g>
          );
        })}
      </svg>
    </div>
  );
}
