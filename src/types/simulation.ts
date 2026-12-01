export type DataStructureId =
  | 'array'
  | 'linked-list'
  | 'stack'
  | 'queue'
  | 'tree'
  | 'graph';

export type Language = 'id' | 'en';

export type ThemeMode = 'auto' | 'dark' | 'light';

export interface BilingualText {
  id: string;
  en: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning';
  timestamp: string;
  structureId: DataStructureId;
}

export interface ArrayItem {
  id: string;
  value: number;
}

export interface ArrayState {
  items: ArrayItem[];
  capacity: number;
}

export interface LinkedListNode {
  id: string;
  value: number;
}

export interface LinkedListState {
  nodes: LinkedListNode[];
}

export interface StackState {
  items: ArrayItem[];
  maxCapacity: number;
}

export interface QueueState {
  items: ArrayItem[];
  maxCapacity: number;
}

export interface TreeNode {
  id: string;
  value: number;
  left: string | null;
  right: string | null;
}

export interface TreeState {
  nodes: Record<string, TreeNode>;
  rootId: string | null;
}

export interface GraphNode {
  id: string;
  label: string;
  x: number;
  y: number;
}

export interface GraphEdge {
  id: string;
  from: string;
  to: string;
  weight: number;
}

export interface GraphState {
  nodes: GraphNode[];
  edges: GraphEdge[];
}

export type StructureDataState =
  | ArrayState
  | LinkedListState
  | StackState
  | QueueState
  | TreeState
  | GraphState;

export interface SignificantEventPayload {
  title: BilingualText;
  message: BilingualText;
  level: 'info' | 'success' | 'warning';
}

export interface SimulationStep<T = StructureDataState> {
  state: T;
  highlightedIds: string[];
  highlightedEdgeIds?: string[];
  activeId?: string;
  foundId?: string;
  errorId?: string;
  visitedIds?: string[];
  pointerLabel?: { targetId: string; text: string };
  narration: BilingualText;
  pseudocodeLines: string[];
  activeLine: number;
  activeOperation: string;
  activeComplexity: string;
  significantEvent?: SignificantEventPayload;
}

export interface ComplexityRow {
  operation: BilingualText;
  average: string;
  worst: string;
  note: BilingualText;
}

export interface QuizQuestion {
  id: string;
  question: BilingualText;
  options: BilingualText[];
  correctIndex: number;
  explanation: BilingualText;
}

export interface CurriculumTopic {
  id: DataStructureId;
  priorityOrder: number;
  name: BilingualText;
  shortDesc: BilingualText;
  simTitle: BilingualText;
  simDesc: BilingualText;
  analogy: BilingualText;
  spaceComplexity: string;
  complexities: ComplexityRow[];
  defaultPseudocode: string[];
  quizzes: QuizQuestion[];
}
