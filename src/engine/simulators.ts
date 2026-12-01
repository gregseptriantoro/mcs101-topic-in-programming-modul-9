import {
  ArrayState,
  GraphEdge,
  GraphNode,
  GraphState,
  LinkedListState,
  QueueState,
  SimulationStep,
  StackState,
  TreeNode,
  TreeState,
} from '../types/simulation';

let uidCounter = 100;
export function nextUid(prefix = 'id'): string {
  uidCounter += 1;
  return `${prefix}-${uidCounter}-${Math.random().toString(36).slice(2, 6)}`;
}

// ==========================================
// INITIAL STATES
// ==========================================

export function getInitialArrayState(): ArrayState {
  return {
    capacity: 8,
    items: [
      { id: 'arr-1', value: 14 },
      { id: 'arr-2', value: 28 },
      { id: 'arr-3', value: 35 },
      { id: 'arr-4', value: 49 },
    ],
  };
}

export function getInitialLinkedListState(): LinkedListState {
  return {
    nodes: [
      { id: 'll-1', value: 12 },
      { id: 'll-2', value: 27 },
      { id: 'll-3', value: 35 },
      { id: 'll-4', value: 42 },
    ],
  };
}

export function getInitialStackState(): StackState {
  return {
    maxCapacity: 6,
    items: [
      { id: 'stk-1', value: 15 },
      { id: 'stk-2', value: 24 },
      { id: 'stk-3', value: 38 },
    ],
  };
}

export function getInitialQueueState(): QueueState {
  return {
    maxCapacity: 7,
    items: [
      { id: 'que-1', value: 10 },
      { id: 'que-2', value: 22 },
      { id: 'que-3', value: 31 },
    ],
  };
}

export function getInitialTreeState(): TreeState {
  return {
    rootId: 'tr-50',
    nodes: {
      'tr-50': { id: 'tr-50', value: 50, left: 'tr-30', right: 'tr-70' },
      'tr-30': { id: 'tr-30', value: 30, left: 'tr-20', right: 'tr-40' },
      'tr-70': { id: 'tr-70', value: 70, left: 'tr-60', right: 'tr-85' },
      'tr-20': { id: 'tr-20', value: 20, left: null, right: null },
      'tr-40': { id: 'tr-40', value: 40, left: null, right: null },
      'tr-60': { id: 'tr-60', value: 60, left: null, right: null },
      'tr-85': { id: 'tr-85', value: 85, left: null, right: null },
    },
  };
}

export function getInitialGraphState(): GraphState {
  const nodes: GraphNode[] = [
    { id: 'A', label: 'A', x: 140, y: 120 },
    { id: 'B', label: 'B', x: 310, y: 60 },
    { id: 'C', label: 'C', x: 310, y: 195 },
    { id: 'D', label: 'D', x: 495, y: 60 },
    { id: 'E', label: 'E', x: 495, y: 195 },
    { id: 'F', label: 'F', x: 645, y: 125 },
  ];
  const edges: GraphEdge[] = [
    { id: 'e-AB', from: 'A', to: 'B', weight: 4 },
    { id: 'e-AC', from: 'A', to: 'C', weight: 2 },
    { id: 'e-BC', from: 'B', to: 'C', weight: 1 },
    { id: 'e-BD', from: 'B', to: 'D', weight: 5 },
    { id: 'e-CE', from: 'C', to: 'E', weight: 7 },
    { id: 'e-DE', from: 'D', to: 'E', weight: 3 },
    { id: 'e-DF', from: 'D', to: 'F', weight: 2 },
    { id: 'e-EF', from: 'E', to: 'F', weight: 4 },
  ];
  return { nodes, edges };
}

// ==========================================
// 1. ARRAY SIMULATOR
// ==========================================

export function generateArrayInsertAtSteps(
  current: ArrayState,
  indexInput: number,
  value: number
): SimulationStep<ArrayState>[] {
  const code = [
    'function insertAt(arr, index, value):',
    '  if arr.length >= arr.capacity: return OVERFLOW',
    '  for i = arr.length - 1 down to index:',
    '    arr[i + 1] = arr[i]  // shift right',
    '  arr[index] = value',
    '  arr.length = arr.length + 1',
  ];

  const steps: SimulationStep<ArrayState>[] = [];
  const items = current.items.map((x) => ({ ...x }));
  const targetIndex = Math.max(0, Math.min(indexInput, items.length));

  if (items.length >= current.capacity) {
    steps.push({
      state: current,
      highlightedIds: items.map((i) => i.id),
      errorId: items[items.length - 1]?.id,
      narration: {
        id: `Array penuh (${items.length}/${current.capacity}). Operasi insert dibatalkan (Overflow).`,
        en: `Array is at full capacity (${items.length}/${current.capacity}). Insert aborted (Overflow).`,
      },
      pseudocodeLines: code,
      activeLine: 1,
      activeOperation: `insertAt(${targetIndex}, ${value})`,
      activeComplexity: 'O(1)',
      significantEvent: {
        title: { id: 'Array Penuh (Overflow)', en: 'Array Capacity Reached' },
        message: {
          id: `Tidak dapat menyisipkan ${value} karena kapasitas maksimum ${current.capacity} telah tercapai.`,
          en: `Cannot insert ${value} because maximum capacity of ${current.capacity} is reached.`,
        },
        level: 'warning',
      },
    });
    return steps;
  }

  steps.push({
    state: { ...current, items: items.map((x) => ({ ...x })) },
    highlightedIds: [],
    narration: {
      id: `Memulai penyisipan nilai ${value} pada indeks ${targetIndex}. Kapasitas aman (${items.length}/${current.capacity}).`,
      en: `Starting insertion of ${value} at index ${targetIndex}. Capacity check passed (${items.length}/${current.capacity}).`,
    },
    pseudocodeLines: code,
    activeLine: 0,
    activeOperation: `insertAt(${targetIndex}, ${value})`,
    activeComplexity: 'O(n)',
  });

  // Shift elements right visually step-by-step
  const working = items.map((x) => ({ ...x }));
  if (targetIndex < working.length) {
    for (let i = working.length - 1; i >= targetIndex; i--) {
      const moving = working[i];
      steps.push({
        state: { ...current, items: working.map((x) => ({ ...x })) },
        highlightedIds: [moving.id],
        activeId: moving.id,
        narration: {
          id: `Menggeser elemen ${moving.value} dari indeks [${i}] ke indeks [${i + 1}] agar memberi ruang.`,
          en: `Shifting element ${moving.value} from index [${i}] to [${i + 1}] to open a slot.`,
        },
        pseudocodeLines: code,
        activeLine: 3,
        activeOperation: `insertAt(${targetIndex}, ${value})`,
        activeComplexity: 'O(n)',
      });
    }
  }

  const newItem = { id: nextUid('arr'), value };
  working.splice(targetIndex, 0, newItem);

  steps.push({
    state: { ...current, items: working },
    highlightedIds: [newItem.id],
    foundId: newItem.id,
    narration: {
      id: `Nilai ${value} berhasil ditempatkan di indeks [${targetIndex}]. Panjang array kini ${working.length}.`,
      en: `Value ${value} placed at index [${targetIndex}]. Array length is now ${working.length}.`,
    },
    pseudocodeLines: code,
    activeLine: 4,
    activeOperation: `insertAt(${targetIndex}, ${value})`,
    activeComplexity: targetIndex === items.length ? 'O(1)' : 'O(n)',
    significantEvent: {
      title: { id: 'Elemen Array Disisipkan', en: 'Array Element Inserted' },
      message: {
        id: `Nilai ${value} ditambahkan pada indeks [${targetIndex}] (${working.length}/${current.capacity} terisi).`,
        en: `Value ${value} inserted at index [${targetIndex}] (${working.length}/${current.capacity} used).`,
      },
      level: 'success',
    },
  });

  return steps;
}

export function generateArraySearchSteps(
  current: ArrayState,
  target: number
): SimulationStep<ArrayState>[] {
  const code = [
    'function linearSearch(arr, target):',
    '  for i = 0 to arr.length - 1:',
    '    if arr[i] == target:',
    '      return i  // found!',
    '  return -1  // not found',
  ];

  const steps: SimulationStep<ArrayState>[] = [];
  const visited: string[] = [];

  for (let i = 0; i < current.items.length; i++) {
    const item = current.items[i];
    if (item.value === target) {
      steps.push({
        state: current,
        highlightedIds: [item.id],
        foundId: item.id,
        visitedIds: [...visited],
        narration: {
          id: `Cocok! arr[${i}] bernilai ${item.value} == ${target}. Pencarian selesai di indeks [${i}].`,
          en: `Match found! arr[${i}] equals ${target}. Search returns index [${i}].`,
        },
        pseudocodeLines: code,
        activeLine: 3,
        activeOperation: `search(${target})`,
        activeComplexity: 'O(n)',
        significantEvent: {
          title: { id: 'Nilai Array Ditemukan', en: 'Array Value Found' },
          message: {
            id: `Nilai ${target} ditemukan pada indeks [${i}] setelah ${i + 1} perbandingan.`,
            en: `Value ${target} located at index [${i}] after ${i + 1} comparisons.`,
          },
          level: 'success',
        },
      });
      return steps;
    }

    visited.push(item.id);
    steps.push({
      state: current,
      highlightedIds: [item.id],
      activeId: item.id,
      visitedIds: [...visited],
      narration: {
        id: `Memeriksa indeks [${i}]: nilai ${item.value} ≠ ${target}, lanjut ke indeks berikutnya.`,
        en: `Checking index [${i}]: ${item.value} ≠ ${target}, advancing to next index.`,
      },
      pseudocodeLines: code,
      activeLine: 2,
      activeOperation: `search(${target})`,
      activeComplexity: 'O(n)',
    });
  }

  steps.push({
    state: current,
    highlightedIds: [],
    visitedIds: visited,
    narration: {
      id: `Nilai ${target} tidak ditemukan di seluruh ${current.items.length} elemen array (return -1).`,
      en: `Value ${target} was not found across ${current.items.length} elements (returns -1).`,
    },
    pseudocodeLines: code,
    activeLine: 4,
    activeOperation: `search(${target})`,
    activeComplexity: 'O(n)',
    significantEvent: {
      title: { id: 'Pencarian Selesai', en: 'Search Completed' },
      message: {
        id: `Nilai ${target} tidak ada di dalam array saat ini.`,
        en: `Value ${target} does not exist in the current array.`,
      },
      level: 'info',
    },
  });

  return steps;
}

export function generateArrayDeleteAtSteps(
  current: ArrayState,
  indexInput: number
): SimulationStep<ArrayState>[] {
  const code = [
    'function deleteAt(arr, index):',
    '  if index < 0 or index >= arr.length: return INVALID',
    '  removed = arr[index]',
    '  for i = index to arr.length - 2:',
    '    arr[i] = arr[i + 1]  // shift left',
    '  arr.length = arr.length - 1',
  ];

  const steps: SimulationStep<ArrayState>[] = [];
  if (current.items.length === 0) {
    steps.push({
      state: current,
      highlightedIds: [],
      narration: {
        id: 'Array kosong, tidak ada elemen yang dapat dihapus.',
        en: 'Array is empty; nothing to delete.',
      },
      pseudocodeLines: code,
      activeLine: 1,
      activeOperation: `deleteAt(${indexInput})`,
      activeComplexity: 'O(1)',
    });
    return steps;
  }

  const targetIndex = Math.max(0, Math.min(indexInput, current.items.length - 1));
  const removed = current.items[targetIndex];

  steps.push({
    state: current,
    highlightedIds: [removed.id],
    errorId: removed.id,
    narration: {
      id: `Menargetkan arr[${targetIndex}] (nilai ${removed.value}) untuk dihapus.`,
      en: `Targeting arr[${targetIndex}] (value ${removed.value}) for removal.`,
    },
    pseudocodeLines: code,
    activeLine: 2,
    activeOperation: `deleteAt(${targetIndex})`,
    activeComplexity: 'O(n)',
  });

  for (let i = targetIndex + 1; i < current.items.length; i++) {
    const item = current.items[i];
    steps.push({
      state: current,
      highlightedIds: [item.id],
      activeId: item.id,
      narration: {
        id: `Menggeser elemen ${item.value} dari indeks [${i}] ke kiri menuju indeks [${i - 1}].`,
        en: `Shifting ${item.value} left from index [${i}] to index [${i - 1}].`,
      },
      pseudocodeLines: code,
      activeLine: 4,
      activeOperation: `deleteAt(${targetIndex})`,
      activeComplexity: 'O(n)',
    });
  }

  const nextItems = current.items.filter((_, idx) => idx !== targetIndex);
  steps.push({
    state: { ...current, items: nextItems },
    highlightedIds: [],
    narration: {
      id: `Elemen ${removed.value} dihapus dari indeks [${targetIndex}]. Panjang array menjadi ${nextItems.length}.`,
      en: `Removed ${removed.value} from index [${targetIndex}]. Array length is now ${nextItems.length}.`,
    },
    pseudocodeLines: code,
    activeLine: 5,
    activeOperation: `deleteAt(${targetIndex})`,
    activeComplexity: 'O(n)',
    significantEvent: {
      title: { id: 'Elemen Array Dihapus', en: 'Array Element Deleted' },
      message: {
        id: `Nilai ${removed.value} pada indeks [${targetIndex}] dihapus dan elemen kanan digeser.`,
        en: `Value ${removed.value} at index [${targetIndex}] removed and trailing items shifted.`,
      },
      level: 'info',
    },
  });

  return steps;
}

export function generateArrayAccessSteps(
  current: ArrayState,
  indexInput: number
): SimulationStep<ArrayState>[] {
  const code = [
    'function access(arr, index):',
    '  if index < 0 or index >= arr.length: return OUT_OF_BOUNDS',
    '  address = BASE_ADDR + index * ELEMENT_SIZE',
    '  return memory[address]  // O(1) direct jump',
  ];

  if (indexInput < 0 || indexInput >= current.items.length) {
    return [
      {
        state: current,
        highlightedIds: [],
        narration: {
          id: `Indeks [${indexInput}] di luar batas (valid: 0..${Math.max(0, current.items.length - 1)}).`,
          en: `Index [${indexInput}] is out of bounds (valid: 0..${Math.max(0, current.items.length - 1)}).`,
        },
        pseudocodeLines: code,
        activeLine: 1,
        activeOperation: `access(${indexInput})`,
        activeComplexity: 'O(1)',
        significantEvent: {
          title: { id: 'Indeks Di Luar Batas', en: 'Index Out of Bounds' },
          message: {
            id: `Indeks ${indexInput} tidak valid untuk panjang array ${current.items.length}.`,
            en: `Index ${indexInput} is invalid for array length ${current.items.length}.`,
          },
          level: 'warning',
        },
      },
    ];
  }

  const item = current.items[indexInput];
  return [
    {
      state: current,
      highlightedIds: [item.id],
      activeId: item.id,
      narration: {
        id: `Menghitung alamat memori langsung untuk indeks [${indexInput}] → 0x${(100 + indexInput * 4).toString(16).toUpperCase()}.`,
        en: `Computing direct memory offset for index [${indexInput}] → 0x${(100 + indexInput * 4).toString(16).toUpperCase()}.`,
      },
      pseudocodeLines: code,
      activeLine: 2,
      activeOperation: `access(${indexInput})`,
      activeComplexity: 'O(1)',
    },
    {
      state: current,
      highlightedIds: [item.id],
      foundId: item.id,
      narration: {
        id: `Akses instan O(1): arr[${indexInput}] = ${item.value}.`,
        en: `Instant O(1) read: arr[${indexInput}] = ${item.value}.`,
      },
      pseudocodeLines: code,
      activeLine: 3,
      activeOperation: `access(${indexInput})`,
      activeComplexity: 'O(1)',
    },
  ];
}

// ==========================================
// 2. LINKED LIST SIMULATOR
// ==========================================

export function generateLinkedListAppendSteps(
  current: LinkedListState,
  value: number
): SimulationStep<LinkedListState>[] {
  const code = [
    'function append(head, value):',
    '  newNode = Node(value, next = NULL)',
    '  if head == NULL: return newNode',
    '  curr = head',
    '  while curr.next != NULL:',
    '    curr = curr.next',
    '  curr.next = newNode',
  ];

  const steps: SimulationStep<LinkedListState>[] = [];
  const newNode = { id: nextUid('ll'), value };

  if (current.nodes.length === 0) {
    steps.push({
      state: { nodes: [newNode] },
      highlightedIds: [newNode.id],
      foundId: newNode.id,
      narration: {
        id: `List kosong. HEAD langsung menunjuk ke node baru ${value}.`,
        en: `List was empty. HEAD now points directly to new node ${value}.`,
      },
      pseudocodeLines: code,
      activeLine: 2,
      activeOperation: `append(${value})`,
      activeComplexity: 'O(1)',
      significantEvent: {
        title: { id: 'Node HEAD Dibuat', en: 'HEAD Node Created' },
        message: {
          id: `Node pertama bernilai ${value} kini menjadi HEAD.`,
          en: `First node with value ${value} is now HEAD.`,
        },
        level: 'success',
      },
    });
    return steps;
  }

  const visited: string[] = [];
  for (let i = 0; i < current.nodes.length; i++) {
    const node = current.nodes[i];
    visited.push(node.id);
    const isLast = i === current.nodes.length - 1;
    steps.push({
      state: current,
      highlightedIds: [node.id],
      activeId: node.id,
      visitedIds: [...visited],
      narration: isLast
        ? {
            id: `curr sampai di node terakhir (${node.value}) karena NEXT == NULL.`,
            en: `curr reached tail node (${node.value}) because NEXT == NULL.`,
          }
        : {
            id: `curr berada di node ${node.value}. Karena NEXT ≠ NULL, maju ke node berikutnya.`,
            en: `curr is at node ${node.value}. Since NEXT ≠ NULL, advancing to next node.`,
          },
      pseudocodeLines: code,
      activeLine: isLast ? 4 : 5,
      activeOperation: `append(${value})`,
      activeComplexity: 'O(n)',
    });
  }

  const nextNodes = [...current.nodes, newNode];
  steps.push({
    state: { nodes: nextNodes },
    highlightedIds: [newNode.id],
    foundId: newNode.id,
    narration: {
      id: `NEXT pada node terakhir kini menunjuk ke node ${value}.`,
      en: `NEXT on the previous tail node now points to node ${value}.`,
    },
    pseudocodeLines: code,
    activeLine: 6,
    activeOperation: `append(${value})`,
    activeComplexity: 'O(n)',
    significantEvent: {
      title: { id: 'Node Linked List Ditambahkan', en: 'Linked List Node Appended' },
      message: {
        id: `Node ${value} berhasil ditautkan di akhir list (panjang: ${nextNodes.length}).`,
        en: `Node ${value} linked at the tail (length: ${nextNodes.length}).`,
      },
      level: 'success',
    },
  });

  return steps;
}

export function generateLinkedListSearchSteps(
  current: LinkedListState,
  target: number
): SimulationStep<LinkedListState>[] {
  const code = [
    'function search(head, target):',
    '  curr = head',
    '  while curr != NULL:',
    '    if curr.data == target: return FOUND',
    '    curr = curr.next',
    '  return NOT_FOUND',
  ];

  const steps: SimulationStep<LinkedListState>[] = [];
  const visited: string[] = [];

  for (let i = 0; i < current.nodes.length; i++) {
    const node = current.nodes[i];
    if (node.value === target) {
      steps.push({
        state: current,
        highlightedIds: [node.id],
        foundId: node.id,
        visitedIds: [...visited],
        narration: {
          id: `Ditemukan! Node ke-${i + 1} menyimpan nilai ${target}.`,
          en: `Found! Node #${i + 1} holds target value ${target}.`,
        },
        pseudocodeLines: code,
        activeLine: 3,
        activeOperation: `search(${target})`,
        activeComplexity: 'O(n)',
        significantEvent: {
          title: { id: 'Node Ditemukan', en: 'Node Found' },
          message: {
            id: `Nilai ${target} ditemukan pada posisi ke-${i + 1} dari HEAD.`,
            en: `Value ${target} found at position #${i + 1} from HEAD.`,
          },
          level: 'success',
        },
      });
      return steps;
    }

    visited.push(node.id);
    steps.push({
      state: current,
      highlightedIds: [node.id],
      activeId: node.id,
      visitedIds: [...visited],
      narration: {
        id: `Memeriksa node ${node.value} ≠ ${target}, mengikuti pointer NEXT...`,
        en: `Inspecting node ${node.value} ≠ ${target}, following NEXT pointer...`,
      },
      pseudocodeLines: code,
      activeLine: 4,
      activeOperation: `search(${target})`,
      activeComplexity: 'O(n)',
    });
  }

  steps.push({
    state: current,
    highlightedIds: [],
    visitedIds: visited,
    narration: {
      id: `Mencapai NULL. Nilai ${target} tidak ditemukan dalam linked list.`,
      en: `Reached NULL. Value ${target} was not found in the linked list.`,
    },
    pseudocodeLines: code,
    activeLine: 5,
    activeOperation: `search(${target})`,
    activeComplexity: 'O(n)',
    significantEvent: {
      title: { id: 'Pencarian Mencapai NULL', en: 'Search Reached NULL' },
      message: {
        id: `Nilai ${target} tidak ditemukan dalam rantai node.`,
        en: `Value ${target} does not exist in the node chain.`,
      },
      level: 'info',
    },
  });

  return steps;
}

export function generateLinkedListDeleteSteps(
  current: LinkedListState,
  target: number
): SimulationStep<LinkedListState>[] {
  const code = [
    'function deleteValue(head, target):',
    '  if head == NULL: return NULL',
    '  if head.data == target: return head.next',
    '  prev = head; curr = head.next',
    '  while curr != NULL and curr.data != target:',
    '    prev = curr; curr = curr.next',
    '  if curr != NULL: prev.next = curr.next',
  ];

  const steps: SimulationStep<LinkedListState>[] = [];
  if (current.nodes.length === 0) {
    return [
      {
        state: current,
        highlightedIds: [],
        narration: {
          id: 'Linked list kosong, tidak ada node yang dapat dihapus.',
          en: 'Linked list is empty; nothing to delete.',
        },
        pseudocodeLines: code,
        activeLine: 1,
        activeOperation: `delete(${target})`,
        activeComplexity: 'O(1)',
      },
    ];
  }

  const visited: string[] = [];
  for (let i = 0; i < current.nodes.length; i++) {
    const node = current.nodes[i];
    if (node.value === target) {
      steps.push({
        state: current,
        highlightedIds: [node.id],
        errorId: node.id,
        visitedIds: [...visited],
        narration: {
          id:
            i === 0
              ? `Node HEAD (${target}) cocok! Menggeser HEAD ke node berikutnya.`
              : `Node ${target} ditemukan! Memutuskan tautan dari node sebelumnya (${current.nodes[i - 1].value}).`,
          en:
            i === 0
              ? `HEAD node (${target}) matched! Moving HEAD to the next node.`
              : `Node ${target} matched! Rewiring prev.next from node ${current.nodes[i - 1].value}.`,
        },
        pseudocodeLines: code,
        activeLine: i === 0 ? 2 : 6,
        activeOperation: `delete(${target})`,
        activeComplexity: i === 0 ? 'O(1)' : 'O(n)',
      });

      const nextNodes = current.nodes.filter((_, idx) => idx !== i);
      steps.push({
        state: { nodes: nextNodes },
        highlightedIds: nextNodes[i] ? [nextNodes[i].id] : [],
        narration: {
          id: `Node ${target} berhasil dihapus. Pointer NEXT telah diperbarui (sisa ${nextNodes.length} node).`,
          en: `Node ${target} deleted. NEXT pointers updated (${nextNodes.length} nodes left).`,
        },
        pseudocodeLines: code,
        activeLine: i === 0 ? 2 : 6,
        activeOperation: `delete(${target})`,
        activeComplexity: i === 0 ? 'O(1)' : 'O(n)',
        significantEvent: {
          title: { id: 'Node Linked List Dihapus', en: 'Linked List Node Deleted' },
          message: {
            id: `Node bernilai ${target} dihapus dan pointer NEXT disambungkan ulang.`,
            en: `Node with value ${target} removed and pointers re-linked.`,
          },
          level: 'info',
        },
      });
      return steps;
    }

    visited.push(node.id);
    steps.push({
      state: current,
      highlightedIds: [node.id],
      activeId: node.id,
      visitedIds: [...visited],
      narration: {
        id: `Node ${node.value} ≠ ${target}. Melangkah ke node berikutnya.`,
        en: `Node ${node.value} ≠ ${target}. Stepping to next node.`,
      },
      pseudocodeLines: code,
      activeLine: 5,
      activeOperation: `delete(${target})`,
      activeComplexity: 'O(n)',
    });
  }

  steps.push({
    state: current,
    highlightedIds: [],
    visitedIds: visited,
    narration: {
      id: `Node bernilai ${target} tidak ditemukan sehingga struktur list tidak berubah.`,
      en: `No node matched ${target}; the linked list remains unchanged.`,
    },
    pseudocodeLines: code,
    activeLine: 6,
    activeOperation: `delete(${target})`,
    activeComplexity: 'O(n)',
  });

  return steps;
}

// ==========================================
// 3. STACK SIMULATOR
// ==========================================

export function generateStackPushSteps(
  current: StackState,
  value: number
): SimulationStep<StackState>[] {
  const code = [
    'function push(stack, value):',
    '  if stack.size == stack.capacity:',
    '    raise STACK_OVERFLOW',
    '  stack.top = stack.top + 1',
    '  stack[stack.top] = value',
  ];

  if (current.items.length >= current.maxCapacity) {
    return [
      {
        state: current,
        highlightedIds: [current.items[current.items.length - 1].id],
        errorId: current.items[current.items.length - 1].id,
        narration: {
          id: `Stack Overflow! Kapasitas maksimum (${current.maxCapacity}) sudah penuh.`,
          en: `Stack Overflow! Maximum capacity (${current.maxCapacity}) has been reached.`,
        },
        pseudocodeLines: code,
        activeLine: 2,
        activeOperation: `push(${value})`,
        activeComplexity: 'O(1)',
        significantEvent: {
          title: { id: 'Stack Overflow!', en: 'Stack Overflow!' },
          message: {
            id: `Gagal push(${value}) karena stack sudah mencapai batas ${current.maxCapacity} elemen.`,
            en: `Failed to push(${value}) because the stack reached its ${current.maxCapacity}-item limit.`,
          },
          level: 'warning',
        },
      },
    ];
  }

  const newItem = { id: nextUid('stk'), value };
  const nextItems = [...current.items, newItem];

  return [
    {
      state: current,
      highlightedIds: current.items.length
        ? [current.items[current.items.length - 1].id]
        : [],
      activeId: current.items[current.items.length - 1]?.id,
      narration: {
        id: `Memeriksa kapasitas (${current.items.length}/${current.maxCapacity}). Ruang tersedia untuk Push(${value}).`,
        en: `Checking capacity (${current.items.length}/${current.maxCapacity}). Space available for Push(${value}).`,
      },
      pseudocodeLines: code,
      activeLine: 1,
      activeOperation: `push(${value})`,
      activeComplexity: 'O(1)',
    },
    {
      state: { ...current, items: nextItems },
      highlightedIds: [newItem.id],
      foundId: newItem.id,
      narration: {
        id: `Push(${value}) berhasil! Elemen ${value} kini berada di posisi TOP.`,
        en: `Push(${value}) complete! Element ${value} is now at TOP.`,
      },
      pseudocodeLines: code,
      activeLine: 4,
      activeOperation: `push(${value})`,
      activeComplexity: 'O(1)',
      significantEvent: {
        title: { id: 'Stack Push Berhasil', en: 'Stack Push Complete' },
        message: {
          id: `Nilai ${value} masuk ke puncak Stack (TOP). Tinggi stack: ${nextItems.length}.`,
          en: `Value ${value} pushed onto TOP of stack. Stack height: ${nextItems.length}.`,
        },
        level: 'success',
      },
    },
  ];
}

export function generateStackPopSteps(
  current: StackState
): SimulationStep<StackState>[] {
  const code = [
    'function pop(stack):',
    '  if stack.size == 0:',
    '    raise STACK_UNDERFLOW',
    '  value = stack[stack.top]',
    '  stack.top = stack.top - 1',
    '  return value',
  ];

  if (current.items.length === 0) {
    return [
      {
        state: current,
        highlightedIds: [],
        narration: {
          id: 'Stack Underflow! Tidak ada elemen tersisa untuk di-Pop.',
          en: 'Stack Underflow! No elements left to Pop.',
        },
        pseudocodeLines: code,
        activeLine: 2,
        activeOperation: 'pop()',
        activeComplexity: 'O(1)',
        significantEvent: {
          title: { id: 'Stack Underflow!', en: 'Stack Underflow!' },
          message: {
            id: 'Tidak bisa melakukan Pop karena Stack sedang kosong.',
            en: 'Cannot Pop because the Stack is currently empty.',
          },
          level: 'warning',
        },
      },
    ];
  }

  const topItem = current.items[current.items.length - 1];
  const nextItems = current.items.slice(0, -1);

  return [
    {
      state: current,
      highlightedIds: [topItem.id],
      errorId: topItem.id,
      narration: {
        id: `Mengambil elemen TOP (${topItem.value}) sesuai aturan LIFO.`,
        en: `Reading TOP element (${topItem.value}) following LIFO.`,
      },
      pseudocodeLines: code,
      activeLine: 3,
      activeOperation: 'pop()',
      activeComplexity: 'O(1)',
    },
    {
      state: { ...current, items: nextItems },
      highlightedIds: nextItems.length
        ? [nextItems[nextItems.length - 1].id]
        : [],
      activeId: nextItems[nextItems.length - 1]?.id,
      narration: {
        id: `Pop() mengembalikan ${topItem.value}. TOP turun ke ${nextItems.length ? nextItems[nextItems.length - 1].value : 'NULL (kosong)'}.`,
        en: `Pop() returned ${topItem.value}. TOP now points to ${nextItems.length ? nextItems[nextItems.length - 1].value : 'NULL (empty)'}.`,
      },
      pseudocodeLines: code,
      activeLine: 5,
      activeOperation: 'pop()',
      activeComplexity: 'O(1)',
      significantEvent: {
        title: { id: 'Stack Pop Selesai', en: 'Stack Pop Complete' },
        message: {
          id: `Elemen ${topItem.value} dikeluarkan dari Stack.${nextItems.length === 0 ? ' Stack kini kosong!' : ''}`,
          en: `Element ${topItem.value} popped from Stack.${nextItems.length === 0 ? ' Stack is now empty!' : ''}`,
        },
        level: nextItems.length === 0 ? 'warning' : 'info',
      },
    },
  ];
}

export function generateStackPeekSteps(
  current: StackState
): SimulationStep<StackState>[] {
  const code = [
    'function peek(stack):',
    '  if stack.size == 0: return NULL',
    '  return stack[stack.top]',
  ];

  if (current.items.length === 0) {
    return [
      {
        state: current,
        highlightedIds: [],
        narration: {
          id: 'Stack kosong, Peek() mengembalikan NULL.',
          en: 'Stack is empty; Peek() returns NULL.',
        },
        pseudocodeLines: code,
        activeLine: 1,
        activeOperation: 'peek()',
        activeComplexity: 'O(1)',
      },
    ];
  }

  const top = current.items[current.items.length - 1];
  return [
    {
      state: current,
      highlightedIds: [top.id],
      foundId: top.id,
      narration: {
        id: `Peek() melihat nilai TOP = ${top.value} tanpa menghapusnya.`,
        en: `Peek() inspects TOP = ${top.value} without modifying the stack.`,
      },
      pseudocodeLines: code,
      activeLine: 2,
      activeOperation: 'peek()',
      activeComplexity: 'O(1)',
    },
  ];
}

// ==========================================
// 4. QUEUE SIMULATOR
// ==========================================

export function generateQueueEnqueueSteps(
  current: QueueState,
  value: number
): SimulationStep<QueueState>[] {
  const code = [
    'function enqueue(queue, value):',
    '  if queue.size == queue.capacity:',
    '    raise QUEUE_FULL',
    '  queue.rear = queue.rear + 1',
    '  queue[queue.rear] = value',
  ];

  if (current.items.length >= current.maxCapacity) {
    return [
      {
        state: current,
        highlightedIds: [current.items[current.items.length - 1].id],
        errorId: current.items[current.items.length - 1].id,
        narration: {
          id: `Antrean penuh (${current.maxCapacity}/${current.maxCapacity}). Enqueue(${value}) ditolak.`,
          en: `Queue is full (${current.maxCapacity}/${current.maxCapacity}). Enqueue(${value}) rejected.`,
        },
        pseudocodeLines: code,
        activeLine: 2,
        activeOperation: `enqueue(${value})`,
        activeComplexity: 'O(1)',
        significantEvent: {
          title: { id: 'Queue Penuh!', en: 'Queue Full!' },
          message: {
            id: `Tidak dapat Enqueue(${value}) karena kapasitas antrean penuh.`,
            en: `Cannot Enqueue(${value}) because queue capacity is full.`,
          },
          level: 'warning',
        },
      },
    ];
  }

  const newItem = { id: nextUid('que'), value };
  const nextItems = [...current.items, newItem];

  return [
    {
      state: current,
      highlightedIds: current.items.length
        ? [current.items[current.items.length - 1].id]
        : [],
      activeId: current.items[current.items.length - 1]?.id,
      narration: {
        id: `Memposisikan elemen baru ${value} di belakang antrean (REAR).`,
        en: `Preparing to add ${value} at the REAR of the queue.`,
      },
      pseudocodeLines: code,
      activeLine: 3,
      activeOperation: `enqueue(${value})`,
      activeComplexity: 'O(1)',
    },
    {
      state: { ...current, items: nextItems },
      highlightedIds: [newItem.id],
      foundId: newItem.id,
      narration: {
        id: `Enqueue(${value}) selesai! Pointer REAR kini menunjuk ke ${value}.`,
        en: `Enqueue(${value}) complete! REAR pointer now points to ${value}.`,
      },
      pseudocodeLines: code,
      activeLine: 4,
      activeOperation: `enqueue(${value})`,
      activeComplexity: 'O(1)',
      significantEvent: {
        title: { id: 'Data Masuk Antrean (Enqueue)', en: 'Item Enqueued' },
        message: {
          id: `Nilai ${value} masuk di posisi REAR. Total antrean: ${nextItems.length}.`,
          en: `Value ${value} added at REAR. Total queue length: ${nextItems.length}.`,
        },
        level: 'success',
      },
    },
  ];
}

export function generateQueueDequeueSteps(
  current: QueueState
): SimulationStep<QueueState>[] {
  const code = [
    'function dequeue(queue):',
    '  if queue.size == 0:',
    '    raise QUEUE_EMPTY',
    '  value = queue[queue.front]',
    '  queue.front = queue.front + 1',
    '  return value',
  ];

  if (current.items.length === 0) {
    return [
      {
        state: current,
        highlightedIds: [],
        narration: {
          id: 'Antrean kosong (Queue Empty). Tidak ada elemen untuk Dequeue.',
          en: 'Queue is empty. Nothing to Dequeue.',
        },
        pseudocodeLines: code,
        activeLine: 2,
        activeOperation: 'dequeue()',
        activeComplexity: 'O(1)',
        significantEvent: {
          title: { id: 'Queue Kosong', en: 'Queue Empty' },
          message: {
            id: 'Operasi Dequeue gagal karena antrean tidak memiliki elemen.',
            en: 'Dequeue could not run because the queue is empty.',
          },
          level: 'warning',
        },
      },
    ];
  }

  const frontItem = current.items[0];
  const nextItems = current.items.slice(1);

  return [
    {
      state: current,
      highlightedIds: [frontItem.id],
      errorId: frontItem.id,
      narration: {
        id: `Memilih elemen terdepan FRONT (${frontItem.value}) sesuai prinsip FIFO.`,
        en: `Selecting FRONT element (${frontItem.value}) under FIFO.`,
      },
      pseudocodeLines: code,
      activeLine: 3,
      activeOperation: 'dequeue()',
      activeComplexity: 'O(1)',
    },
    {
      state: { ...current, items: nextItems },
      highlightedIds: nextItems.length ? [nextItems[0].id] : [],
      activeId: nextItems[0]?.id,
      narration: {
        id: `Dequeue() mengeluarkan ${frontItem.value}. FRONT kini bergeser ke ${nextItems.length ? nextItems[0].value : 'NULL (kosong)'}.`,
        en: `Dequeue() removed ${frontItem.value}. FRONT advances to ${nextItems.length ? nextItems[0].value : 'NULL (empty)'}.`,
      },
      pseudocodeLines: code,
      activeLine: 5,
      activeOperation: 'dequeue()',
      activeComplexity: 'O(1)',
      significantEvent: {
        title: { id: 'Data Keluar Antrean (Dequeue)', en: 'Item Dequeued' },
        message: {
          id: `Elemen ${frontItem.value} selesai diproses dari FRONT.`,
          en: `Element ${frontItem.value} processed and removed from FRONT.`,
        },
        level: 'info',
      },
    },
  ];
}

// ==========================================
// 5. BINARY SEARCH TREE SIMULATOR
// ==========================================

function cloneTree(tree: TreeState): TreeState {
  const copyNodes: Record<string, TreeNode> = {};
  for (const [k, v] of Object.entries(tree.nodes)) {
    copyNodes[k] = { ...v };
  }
  return { rootId: tree.rootId, nodes: copyNodes };
}

function getTreeHeight(tree: TreeState, nodeId: string | null): number {
  if (!nodeId || !tree.nodes[nodeId]) return 0;
  return (
    1 +
    Math.max(
      getTreeHeight(tree, tree.nodes[nodeId].left),
      getTreeHeight(tree, tree.nodes[nodeId].right)
    )
  );
}

export function generateTreeInsertSteps(
  current: TreeState,
  value: number
): SimulationStep<TreeState>[] {
  const code = [
    'function insertBST(node, value):',
    '  if node == NULL: return Node(value)',
    '  if value < node.value:',
    '    node.left = insertBST(node.left, value)',
    '  else if value > node.value:',
    '    node.right = insertBST(node.right, value)',
    '  return node',
  ];

  const steps: SimulationStep<TreeState>[] = [];
  const prevHeight = getTreeHeight(current, current.rootId);

  if (!current.rootId) {
    const rootNode: TreeNode = {
      id: nextUid('tr'),
      value,
      left: null,
      right: null,
    };
    const nextTree: TreeState = {
      rootId: rootNode.id,
      nodes: { [rootNode.id]: rootNode },
    };
    steps.push({
      state: nextTree,
      highlightedIds: [rootNode.id],
      foundId: rootNode.id,
      narration: {
        id: `Tree kosong. Node ${value} menjadi ROOT baru.`,
        en: `Tree was empty. Node ${value} becomes the new ROOT.`,
      },
      pseudocodeLines: code,
      activeLine: 1,
      activeOperation: `insert(${value})`,
      activeComplexity: 'O(1)',
      significantEvent: {
        title: { id: 'ROOT Tree Dibuat', en: 'Tree ROOT Created' },
        message: {
          id: `Node ${value} ditetapkan sebagai ROOT pohon BST.`,
          en: `Node ${value} set as the BST ROOT.`,
        },
        level: 'success',
      },
    });
    return steps;
  }

  let currId: string | null = current.rootId;
  const visited: string[] = [];

  while (currId) {
    const currNode: TreeNode | undefined = current.nodes[currId];
    if (!currNode) break;
    visited.push(currNode.id);

    if (value === currNode.value) {
      steps.push({
        state: current,
        highlightedIds: [currNode.id],
        foundId: currNode.id,
        visitedIds: [...visited],
        narration: {
          id: `Nilai ${value} sudah ada pada BST. Duplikat tidak disisipkan.`,
          en: `Value ${value} already exists in BST. Duplicate skipped.`,
        },
        pseudocodeLines: code,
        activeLine: 6,
        activeOperation: `insert(${value})`,
        activeComplexity: 'O(log n)',
      });
      return steps;
    }

    const goLeft: boolean = value < currNode.value;
    steps.push({
      state: current,
      highlightedIds: [currNode.id],
      activeId: currNode.id,
      visitedIds: [...visited],
      narration: goLeft
        ? {
            id: `${value} < ${currNode.value} → belok ke cabang KIRI dari ${currNode.value}.`,
            en: `${value} < ${currNode.value} → branching LEFT from ${currNode.value}.`,
          }
        : {
            id: `${value} > ${currNode.value} → belok ke cabang KANAN dari ${currNode.value}.`,
            en: `${value} > ${currNode.value} → branching RIGHT from ${currNode.value}.`,
          },
      pseudocodeLines: code,
      activeLine: goLeft ? 3 : 5,
      activeOperation: `insert(${value})`,
      activeComplexity: 'O(log n)',
    });

    const nextChildId: string | null = goLeft ? currNode.left : currNode.right;
    if (!nextChildId) {
      const nextTree = cloneTree(current);
      const newId = nextUid('tr');
      nextTree.nodes[newId] = { id: newId, value, left: null, right: null };
      if (goLeft) {
        nextTree.nodes[currNode.id].left = newId;
      } else {
        nextTree.nodes[currNode.id].right = newId;
      }
      const newHeight = getTreeHeight(nextTree, nextTree.rootId);
      const heightChanged = newHeight > prevHeight;

      steps.push({
        state: nextTree,
        highlightedIds: [newId],
        foundId: newId,
        visitedIds: visited,
        narration: {
          id: `Node ${value} berhasil dipasang sebagai anak ${goLeft ? 'kiri' : 'kanan'} dari ${currNode.value}.${heightChanged ? ` Tinggi tree bertambah menjadi ${newHeight}!` : ''}`,
          en: `Inserted ${value} as ${goLeft ? 'left' : 'right'} child of ${currNode.value}.${heightChanged ? ` Tree height grew to ${newHeight}!` : ''}`,
        },
        pseudocodeLines: code,
        activeLine: 1,
        activeOperation: `insert(${value})`,
        activeComplexity: 'O(log n)',
        significantEvent: {
          title: heightChanged
            ? { id: 'Tinggi Tree Bertambah!', en: 'Tree Height Increased!' }
            : { id: 'Node BST Disisipkan', en: 'BST Node Inserted' },
          message: {
            id: `Node ${value} ditempatkan di bawah ${currNode.value} (tinggi tree: ${newHeight}).`,
            en: `Node ${value} attached under ${currNode.value} (tree height: ${newHeight}).`,
          },
          level: heightChanged ? 'warning' : 'success',
        },
      });
      return steps;
    }
    currId = nextChildId;
  }

  return steps;
}

export function generateTreeSearchSteps(
  current: TreeState,
  target: number
): SimulationStep<TreeState>[] {
  const code = [
    'function searchBST(node, target):',
    '  if node == NULL: return NOT_FOUND',
    '  if target == node.value: return FOUND',
    '  if target < node.value:',
    '    return searchBST(node.left, target)',
    '  return searchBST(node.right, target)',
  ];

  const steps: SimulationStep<TreeState>[] = [];
  let currId = current.rootId;
  const visited: string[] = [];

  while (currId) {
    const node = current.nodes[currId];
    if (node.value === target) {
      steps.push({
        state: current,
        highlightedIds: [node.id],
        foundId: node.id,
        visitedIds: [...visited],
        narration: {
          id: `Cocok! Nilai ${target} ditemukan di node ini setelah ${visited.length + 1} langkah.`,
          en: `Match! Value ${target} found at this node in ${visited.length + 1} steps.`,
        },
        pseudocodeLines: code,
        activeLine: 2,
        activeOperation: `search(${target})`,
        activeComplexity: 'O(log n)',
        significantEvent: {
          title: { id: 'Node BST Ditemukan', en: 'BST Node Found' },
          message: {
            id: `Nilai ${target} ditemukan dalam ${visited.length + 1} perbandingan cabang.`,
            en: `Value ${target} found in ${visited.length + 1} branch comparisons.`,
          },
          level: 'success',
        },
      });
      return steps;
    }

    visited.push(node.id);
    const goLeft = target < node.value;
    steps.push({
      state: current,
      highlightedIds: [node.id],
      activeId: node.id,
      visitedIds: [...visited],
      narration: goLeft
        ? {
            id: `${target} < ${node.value} → mengabaikan subtree kanan, turun ke KIRI.`,
            en: `${target} < ${node.value} → pruning right subtree, moving LEFT.`,
          }
        : {
            id: `${target} > ${node.value} → mengabaikan subtree kiri, turun ke KANAN.`,
            en: `${target} > ${node.value} → pruning left subtree, moving RIGHT.`,
          },
      pseudocodeLines: code,
      activeLine: goLeft ? 4 : 5,
      activeOperation: `search(${target})`,
      activeComplexity: 'O(log n)',
    });

    currId = goLeft ? node.left : node.right;
  }

  steps.push({
    state: current,
    highlightedIds: [],
    visitedIds: visited,
    narration: {
      id: `Cabang NULL tercapai. Nilai ${target} tidak ada di dalam Tree.`,
      en: `Reached NULL branch. Value ${target} does not exist in the Tree.`,
    },
    pseudocodeLines: code,
    activeLine: 1,
    activeOperation: `search(${target})`,
    activeComplexity: 'O(log n)',
  });

  return steps;
}

export function generateTreeInorderSteps(
  current: TreeState
): SimulationStep<TreeState>[] {
  const code = [
    'function inorder(node):',
    '  if node == NULL: return',
    '  inorder(node.left)',
    '  visit(node.value)',
    '  inorder(node.right)',
  ];

  const steps: SimulationStep<TreeState>[] = [];
  const visited: string[] = [];
  const output: number[] = [];

  function walk(nodeId: string | null) {
    if (!nodeId || !current.nodes[nodeId]) return;
    const node = current.nodes[nodeId];
    walk(node.left);
    visited.push(node.id);
    output.push(node.value);
    steps.push({
      state: current,
      highlightedIds: [node.id],
      activeId: node.id,
      visitedIds: [...visited],
      narration: {
        id: `Inorder mengunjungi ${node.value} → Urutan sementara: [${output.join(', ')}]`,
        en: `Inorder visits ${node.value} → Sequence so far: [${output.join(', ')}]`,
      },
      pseudocodeLines: code,
      activeLine: 3,
      activeOperation: 'inorder()',
      activeComplexity: 'O(n)',
    });
    walk(node.right);
  }

  walk(current.rootId);
  if (steps.length > 0) {
    steps[steps.length - 1].significantEvent = {
      title: { id: 'Inorder Traversal Selesai', en: 'Inorder Traversal Complete' },
      message: {
        id: `Hasil urutan terurut: ${output.join(' → ')}`,
        en: `Sorted traversal sequence: ${output.join(' → ')}`,
      },
      level: 'success',
    };
  }
  return steps;
}

// ==========================================
// 6. GRAPH SIMULATOR
// ==========================================

export function generateGraphTraversalSteps(
  current: GraphState,
  startId: string,
  mode: 'bfs' | 'dfs'
): SimulationStep<GraphState>[] {
  const bfsCode = [
    'function BFS(graph, start):',
    '  queue = [start], visited = {start}',
    '  while queue is not empty:',
    '    curr = queue.dequeue()',
    '    for neighbor in graph.neighbors(curr):',
    '      if neighbor not in visited:',
    '        visited.add(neighbor); queue.enqueue(neighbor)',
  ];

  const dfsCode = [
    'function DFS(graph, start):',
    '  stack = [start], visited = {}',
    '  while stack is not empty:',
    '    curr = stack.pop()',
    '    if curr not in visited:',
    '      visited.add(curr)',
    '      for neighbor in neighbors(curr): stack.push(neighbor)',
  ];

  const code = mode === 'bfs' ? bfsCode : dfsCode;
  const steps: SimulationStep<GraphState>[] = [];

  if (!current.nodes.some((n) => n.id === startId)) {
    return steps;
  }

  // Build adjacency list
  const adj: Record<string, { neighbor: string; edgeId: string }[]> = {};
  for (const n of current.nodes) adj[n.id] = [];
  for (const e of current.edges) {
    adj[e.from]?.push({ neighbor: e.to, edgeId: e.id });
    adj[e.to]?.push({ neighbor: e.from, edgeId: e.id });
  }

  const visited: string[] = [];
  const traversedEdges: string[] = [];

  if (mode === 'bfs') {
    const seen = new Set<string>([startId]);
    const queue: string[] = [startId];

    steps.push({
      state: current,
      highlightedIds: [startId],
      activeId: startId,
      visitedIds: [],
      narration: {
        id: `Memulai BFS dari simpul ${startId}. Memasukkan ${startId} ke dalam Queue.`,
        en: `Starting BFS from vertex ${startId}. Enqueueing ${startId}.`,
      },
      pseudocodeLines: code,
      activeLine: 1,
      activeOperation: `BFS(${startId})`,
      activeComplexity: 'O(V + E)',
    });

    while (queue.length > 0) {
      const curr = queue.shift()!;
      visited.push(curr);

      steps.push({
        state: current,
        highlightedIds: [curr],
        activeId: curr,
        visitedIds: [...visited],
        highlightedEdgeIds: [...traversedEdges],
        narration: {
          id: `Mengeluarkan ${curr} dari Queue dan menandainya telah dikunjungi. Urutan: [${visited.join(' → ')}]`,
          en: `Dequeued ${curr} and marked visited. Order: [${visited.join(' → ')}]`,
        },
        pseudocodeLines: code,
        activeLine: 3,
        activeOperation: `BFS(${startId})`,
        activeComplexity: 'O(V + E)',
      });

      for (const { neighbor, edgeId } of adj[curr] || []) {
        if (!seen.has(neighbor)) {
          seen.add(neighbor);
          queue.push(neighbor);
          traversedEdges.push(edgeId);
          steps.push({
            state: current,
            highlightedIds: [curr, neighbor],
            activeId: neighbor,
            visitedIds: [...visited],
            highlightedEdgeIds: [...traversedEdges],
            narration: {
              id: `Menemukan tetangga ${neighbor} dari ${curr} melalui sisi ${edgeId.replace('e-', '')}, masukkan ke Queue: [${queue.join(', ')}].`,
              en: `Discovered neighbor ${neighbor} from ${curr} via edge ${edgeId.replace('e-', '')}; enqueued: [${queue.join(', ')}].`,
            },
            pseudocodeLines: code,
            activeLine: 6,
            activeOperation: `BFS(${startId})`,
            activeComplexity: 'O(V + E)',
          });
        }
      }
    }
  } else {
    const stack: string[] = [startId];
    const seen = new Set<string>();
    const edgeByNode: Record<string, string> = {};

    steps.push({
      state: current,
      highlightedIds: [startId],
      activeId: startId,
      visitedIds: [],
      narration: {
        id: `Memulai DFS dari simpul ${startId}. Memasukkan ${startId} ke dalam Stack.`,
        en: `Starting DFS from vertex ${startId}. Pushing ${startId} onto Stack.`,
      },
      pseudocodeLines: code,
      activeLine: 1,
      activeOperation: `DFS(${startId})`,
      activeComplexity: 'O(V + E)',
    });

    while (stack.length > 0) {
      const curr = stack.pop()!;
      if (seen.has(curr)) continue;
      seen.add(curr);
      visited.push(curr);
      if (edgeByNode[curr]) traversedEdges.push(edgeByNode[curr]);

      steps.push({
        state: current,
        highlightedIds: [curr],
        activeId: curr,
        visitedIds: [...visited],
        highlightedEdgeIds: [...traversedEdges],
        narration: {
          id: `Pop ${curr} dari Stack dan menelusuri lebih dalam. Urutan: [${visited.join(' → ')}]`,
          en: `Popped ${curr} from Stack and diving deeper. Order: [${visited.join(' → ')}]`,
        },
        pseudocodeLines: code,
        activeLine: 5,
        activeOperation: `DFS(${startId})`,
        activeComplexity: 'O(V + E)',
      });

      const neighbors = [...(adj[curr] || [])].reverse();
      for (const { neighbor, edgeId } of neighbors) {
        if (!seen.has(neighbor)) {
          stack.push(neighbor);
          if (!edgeByNode[neighbor]) edgeByNode[neighbor] = edgeId;
        }
      }
    }
  }

  if (steps.length > 0) {
    steps[steps.length - 1].significantEvent = {
      title: {
        id: `${mode.toUpperCase()} Graph Selesai`,
        en: `Graph ${mode.toUpperCase()} Complete`,
      },
      message: {
        id: `Semua ${visited.length} simpul terjangkau telah dikunjungi: ${visited.join(' → ')}.`,
        en: `Visited all ${visited.length} reachable vertices: ${visited.join(' → ')}.`,
      },
      level: 'success',
    };
  }

  return steps;
}

export function generateGraphAddEdgeSteps(
  current: GraphState,
  fromId: string,
  toId: string,
  weight: number
): SimulationStep<GraphState>[] {
  const code = [
    'function addEdge(graph, u, v, weight):',
    '  if u == v or edgeExists(u, v): return',
    '  graph.edges.add(Edge(u, v, weight))',
  ];

  if (fromId === toId) {
    return [
      {
        state: current,
        highlightedIds: [fromId],
        errorId: fromId,
        narration: {
          id: `Simpul asal dan tujuan sama (${fromId}). Pilih dua simpul berbeda.`,
          en: `Source and destination are identical (${fromId}). Pick two distinct vertices.`,
        },
        pseudocodeLines: code,
        activeLine: 1,
        activeOperation: `addEdge(${fromId}, ${toId})`,
        activeComplexity: 'O(1)',
      },
    ];
  }

  const exists = current.edges.some(
    (e) =>
      (e.from === fromId && e.to === toId) || (e.from === toId && e.to === fromId)
  );
  if (exists) {
    return [
      {
        state: current,
        highlightedIds: [fromId, toId],
        narration: {
          id: `Sisi antara ${fromId} dan ${toId} sudah terhubung sebelumnya.`,
          en: `Edge between ${fromId} and ${toId} already exists.`,
        },
        pseudocodeLines: code,
        activeLine: 1,
        activeOperation: `addEdge(${fromId}, ${toId})`,
        activeComplexity: 'O(1)',
      },
    ];
  }

  const newEdge: GraphEdge = {
    id: `e-${fromId}${toId}-${Date.now().toString().slice(-4)}`,
    from: fromId,
    to: toId,
    weight,
  };
  const nextGraph: GraphState = {
    nodes: current.nodes,
    edges: [...current.edges, newEdge],
  };

  return [
    {
      state: nextGraph,
      highlightedIds: [fromId, toId],
      highlightedEdgeIds: [newEdge.id],
      foundId: toId,
      narration: {
        id: `Sisi baru (${fromId} — ${toId}) dengan bobot ${weight} berhasil ditambahkan ke Graph.`,
        en: `Added new edge (${fromId} — ${toId}) with weight ${weight} to the Graph.`,
      },
      pseudocodeLines: code,
      activeLine: 2,
      activeOperation: `addEdge(${fromId}, ${toId}, ${weight})`,
      activeComplexity: 'O(1)',
      significantEvent: {
        title: { id: 'Sisi Graph Baru Ditambahkan', en: 'New Graph Edge Added' },
        message: {
          id: `Koneksi ${fromId} ↔ ${toId} (bobot ${weight}) kini aktif.`,
          en: `Connection ${fromId} ↔ ${toId} (weight ${weight}) is now active.`,
        },
        level: 'success',
      },
    },
  ];
}
