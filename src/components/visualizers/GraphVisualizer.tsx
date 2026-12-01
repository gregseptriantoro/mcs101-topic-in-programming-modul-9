import { motion } from 'motion/react';
import { GraphState, Language, SimulationStep } from '../../types/simulation';

interface Props {
  step: SimulationStep<GraphState>;
  language: Language;
}

export function GraphVisualizer({ step, language }: Props) {
  const { nodes, edges } = step.state;
  const nodeMap = new Map(nodes.map((n) => [n.id, n]));

  return (
    <div className="flex flex-col items-center justify-center py-4 px-4 select-none">
      <svg
        width={760}
        height={265}
        viewBox="0 0 760 265"
        className="overflow-visible"
      >
        {/* Edges */}
        {edges.map((edge) => {
          const from = nodeMap.get(edge.from);
          const to = nodeMap.get(edge.to);
          if (!from || !to) return null;

          const isHighlighted = step.highlightedEdgeIds?.includes(edge.id);
          const midX = (from.x + to.x) / 2;
          const midY = (from.y + to.y) / 2;

          return (
            <g key={edge.id}>
              <line
                x1={from.x}
                y1={from.y}
                x2={to.x}
                y2={to.y}
                strokeWidth={isHighlighted ? 3 : 1.75}
                className={`transition-colors duration-200 ${
                  isHighlighted
                    ? 'stroke-[#65A30D] dark:stroke-[#C8FF4C]'
                    : 'stroke-slate-300 dark:stroke-white/20'
                }`}
              />
              {/* Weight badge */}
              <rect
                x={midX - 11}
                y={midY - 9}
                width={22}
                height={18}
                rx={5}
                className="fill-slate-100 dark:fill-[#11151B] stroke-slate-300 dark:stroke-white/15"
                strokeWidth={1}
              />
              <text
                x={midX}
                y={midY + 4}
                textAnchor="middle"
                className={`text-[10px] font-mono font-semibold tabular-nums ${
                  isHighlighted
                    ? 'fill-[#4D7C0F] dark:fill-[#C8FF4C]'
                    : 'fill-slate-600 dark:fill-slate-300'
                }`}
              >
                {edge.weight}
              </text>
            </g>
          );
        })}

        {/* Vertices */}
        {nodes.map((node) => {
          const isActive = step.activeId === node.id;
          const isFound = step.foundId === node.id;
          const isVisited = step.visitedIds?.includes(node.id);
          const visitIndex = step.visitedIds?.indexOf(node.id) ?? -1;

          let circleClass =
            'fill-white dark:fill-[#161B22] stroke-slate-300 dark:stroke-white/25';
          let textClass = 'fill-slate-900 dark:fill-slate-100';

          if (isActive || isFound) {
            circleClass =
              'fill-[#ECFCCB] dark:fill-[#1E2A12] stroke-[#65A30D] dark:stroke-[#C8FF4C]';
            textClass = 'fill-[#1A2E05] dark:fill-[#C8FF4C]';
          } else if (isVisited) {
            circleClass =
              'fill-sky-50 dark:fill-sky-950/60 stroke-sky-500';
            textClass = 'fill-sky-800 dark:fill-sky-300';
          }

          return (
            <motion.g
              key={node.id}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.22 }}
              style={{ transformOrigin: `${node.x}px ${node.y}px` }}
            >
              <circle
                cx={node.x}
                cy={node.y}
                r={24}
                strokeWidth={isActive || isVisited || isFound ? 2.5 : 1.75}
                className={`transition-colors duration-200 ${circleClass}`}
              />
              <text
                x={node.x}
                y={node.y + 5}
                textAnchor="middle"
                className={`text-sm font-mono font-bold ${textClass}`}
              >
                {node.label}
              </text>

              {visitIndex >= 0 && (
                <text
                  x={node.x}
                  y={node.y + 39}
                  textAnchor="middle"
                  className="fill-sky-600 dark:fill-sky-400 text-[10px] font-mono font-semibold"
                >
                  #{visitIndex + 1}
                </text>
              )}
            </motion.g>
          );
        })}
      </svg>

      {step.visitedIds && step.visitedIds.length > 0 && (
        <div className="mt-2 text-xs font-mono text-slate-600 dark:text-slate-300">
          {language === 'id' ? 'Urutan Kunjungan: ' : 'Traversal Order: '}
          <span className="font-semibold text-[#4D7C0F] dark:text-[#C8FF4C]">
            {step.visitedIds.join(' → ')}
          </span>
        </div>
      )}
    </div>
  );
}
