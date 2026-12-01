import type { DataStructureId, Language } from '../types/simulation';

export type ComparisonOperation = 'add' | 'delete' | 'insert' | 'search';

export interface ComparisonRow {
  structureId: DataStructureId;
  action: Record<Language, string>;
  average: string;
  worst: string;
  explanation: Record<Language, string>;
}

export const COMPARISON_TABS: { id: ComparisonOperation; label: Record<Language, string>; description: Record<Language, string> }[] = [
  {
    id: 'add',
    label: { id: 'Add / Tambah', en: 'Add' },
    description: {
      id: 'Menambahkan elemen melalui titik masuk alami pada setiap struktur data, misalnya append, push, enqueue, insert key, atau menambahkan vertex/edge.',
      en: 'Add an element through the structure’s natural entry point, such as append, push, enqueue, key insertion, or adding a vertex/edge.',
    },
  },
  {
    id: 'delete',
    label: { id: 'Delete / Hapus', en: 'Delete' },
    description: {
      id: 'Menghapus elemen menggunakan aturan penghapusan yang lazim pada masing-masing struktur data.',
      en: 'Remove an element using the usual removal rule for each data structure.',
    },
  },
  {
    id: 'insert',
    label: { id: 'Insert / Sisip', en: 'Insert' },
    description: {
      id: 'Menyisipkan elemen pada posisi atau aturan tertentu. Tidak semua struktur memiliki operasi sisip arbitrer sebagai operasi native.',
      en: 'Place an element at a particular position or according to an ordering rule. Not every structure has arbitrary positional insertion as a native operation.',
    },
  },
  {
    id: 'search',
    label: { id: 'Search / Cari', en: 'Search' },
    description: {
      id: 'Mencari nilai atau simpul. Kompleksitas bergantung pada apakah data terurut dan bagaimana struktur direpresentasikan.',
      en: 'Find a value or vertex. Complexity depends on whether data is ordered and how the structure is represented.',
    },
  },
];

export const COMPARISONS: Record<ComparisonOperation, ComparisonRow[]> = {
  add: [
    { structureId: 'array', action: { id: 'Tambah di akhir (kapasitas tersedia)', en: 'Append to end (capacity available)' }, average: 'O(1) amortized', worst: 'O(n)', explanation: { id: 'Append biasanya O(1); ketika dynamic array perlu resize, penyalinan elemen membuat satu operasi menjadi O(n).', en: 'Append is usually O(1); when a dynamic array resizes, copying elements makes that individual operation O(n).' } },
    { structureId: 'linked-list', action: { id: 'Append ke tail', en: 'Append to tail' }, average: 'O(n)', worst: 'O(n)', explanation: { id: 'Asumsi singly linked list tanpa pointer tail: perlu menelusuri node dari HEAD. Dengan tail pointer, append dapat O(1).', en: 'Assumes a singly linked list without a tail pointer: traversal from HEAD is required. With a tail pointer, append can be O(1).' } },
    { structureId: 'stack', action: { id: 'Push ke TOP', en: 'Push onto TOP' }, average: 'O(1)', worst: 'O(1)', explanation: { id: 'Elemen ditambahkan pada satu ujung TOP; tabel mengasumsikan kapasitas sudah tersedia.', en: 'The element is added at TOP; this table assumes capacity is already available.' } },
    { structureId: 'queue', action: { id: 'Enqueue di REAR', en: 'Enqueue at REAR' }, average: 'O(1)', worst: 'O(1)', explanation: { id: 'Menggunakan circular buffer atau linked queue sehingga tidak perlu menggeser elemen.', en: 'Uses a circular buffer or linked queue, avoiding element shifting.' } },
    { structureId: 'tree', action: { id: 'Insert berdasarkan key', en: 'Insert by key' }, average: 'O(log n)', worst: 'O(n)', explanation: { id: 'Rata-rata berlaku pada BST yang relatif seimbang; pohon yang miring dapat membutuhkan traversal hingga semua node.', en: 'Average time assumes a reasonably balanced BST; a skewed tree may require traversing every node.' } },
    { structureId: 'graph', action: { id: 'Tambah vertex atau edge', en: 'Add vertex or edge' }, average: 'O(1)*', worst: 'O(V + E)*', explanation: { id: 'Dengan adjacency list dan tanpa pemeriksaan duplikasi, menambahkan satu vertex/edge dapat O(1) amortized. Pemeriksaan duplikasi atau penghapusan relasi dapat menambah biaya; detail bergantung representasi.', en: 'With an adjacency list and no duplicate scan, adding one vertex/edge can be O(1) amortized. Duplicate checks or relation cleanup add cost; details depend on representation.' } },
  ],
  delete: [
    { structureId: 'array', action: { id: 'Hapus pada indeks', en: 'Delete at index' }, average: 'O(n)', worst: 'O(n)', explanation: { id: 'Elemen setelah posisi yang dihapus harus digeser untuk menutup celah.', en: 'Elements after the deleted position must shift to close the gap.' } },
    { structureId: 'linked-list', action: { id: 'Hapus berdasarkan nilai', en: 'Delete by value' }, average: 'O(n)', worst: 'O(n)', explanation: { id: 'Traversal diperlukan untuk menemukan target dan node sebelumnya. Jika node sebelumnya sudah diketahui, perubahan pointer dapat O(1).', en: 'Traversal is needed to find the target and its predecessor. If the predecessor is already known, rewiring the pointer can be O(1).' } },
    { structureId: 'stack', action: { id: 'Pop dari TOP', en: 'Pop from TOP' }, average: 'O(1)', worst: 'O(1)', explanation: { id: 'Hanya elemen teratas yang dilepas; tidak ada pencarian atau pergeseran.', en: 'Only the top element is removed; no search or shifting is required.' } },
    { structureId: 'queue', action: { id: 'Dequeue dari FRONT', en: 'Dequeue from FRONT' }, average: 'O(1)', worst: 'O(1)', explanation: { id: 'Dengan circular buffer atau pointer FRONT, indeks/pointer maju tanpa menggeser seluruh antrean.', en: 'With a circular buffer or FRONT pointer, the index/pointer advances without shifting the entire queue.' } },
    { structureId: 'tree', action: { id: 'Delete berdasarkan key', en: 'Delete by key' }, average: 'O(log n)', worst: 'O(n)', explanation: { id: 'Biaya mencari dan memperbaiki relasi node mengikuti tinggi pohon; BST miring dapat setinggi n.', en: 'Finding and repairing node relationships follows tree height; a skewed BST can have height n.' } },
    { structureId: 'graph', action: { id: 'Hapus edge / vertex', en: 'Remove edge / vertex' }, average: 'O(deg(v)) / O(V + E)', worst: 'O(V + E)', explanation: { id: 'Menghapus edge memerlukan pencarian pada daftar tetangga. Menghapus vertex juga menghapus semua edge yang terhubung.', en: 'Removing an edge requires finding it in a neighbor list. Removing a vertex also removes all connected edges.' } },
  ],
  insert: [
    { structureId: 'array', action: { id: 'Sisip pada indeks tertentu', en: 'Insert at a specific index' }, average: 'O(n)', worst: 'O(n)', explanation: { id: 'Elemen pada dan setelah indeks tujuan harus digeser ke kanan.', en: 'Elements at and after the target index must shift right.' } },
    { structureId: 'linked-list', action: { id: 'Sisip pada posisi (berdasarkan indeks)', en: 'Insert at position (by index)' }, average: 'O(n)', worst: 'O(n)', explanation: { id: 'Mencari posisi membutuhkan traversal O(n); perubahan pointer setelah posisi ditemukan adalah O(1).', en: 'Finding the position requires O(n) traversal; pointer rewiring after the position is found is O(1).' } },
    { structureId: 'stack', action: { id: 'Tidak native — gunakan Push', en: 'Not native — use Push' }, average: '—', worst: '—', explanation: { id: 'Stack tidak menyisipkan elemen di posisi arbitrer. Penambahan native hanya dilakukan pada TOP.', en: 'A Stack does not insert at arbitrary positions. Its native addition happens only at TOP.' } },
    { structureId: 'queue', action: { id: 'Tidak native — gunakan Enqueue', en: 'Not native — use Enqueue' }, average: '—', worst: '—', explanation: { id: 'Queue standar tidak menyisipkan elemen di tengah. Elemen baru masuk melalui REAR.', en: 'A standard Queue does not insert in the middle. New elements enter through REAR.' } },
    { structureId: 'tree', action: { id: 'Sisip berdasarkan key (urutan BST)', en: 'Insert by key (BST ordering)' }, average: 'O(log n)', worst: 'O(n)', explanation: { id: 'Ini bukan sisip pada indeks; posisi node ditentukan oleh perbandingan key saat menelusuri pohon.', en: 'This is not positional insertion; the node position is determined by key comparisons while traversing the tree.' } },
    { structureId: 'graph', action: { id: 'Tidak native — tambahkan vertex/edge', en: 'Not native — add a vertex/edge' }, average: '—', worst: '—', explanation: { id: 'Graph mengelola simpul dan relasi, bukan posisi elemen dalam urutan. Gunakan operasi Add vertex atau Add edge.', en: 'A Graph manages vertices and relationships, not positions in a sequence. Use Add vertex or Add edge.' } },
  ],
  search: [
    { structureId: 'array', action: { id: 'Linear Search (array tidak terurut)', en: 'Linear search (unsorted array)' }, average: 'O(n)', worst: 'O(n)', explanation: { id: 'Jika array sudah terurut, Binary Search dapat O(log n), tetapi itu memerlukan asumsi urutan dan akses indeks.', en: 'If the array is sorted, Binary Search can be O(log n), but that requires an ordering assumption and index access.' } },
    { structureId: 'linked-list', action: { id: 'Traversal dari HEAD', en: 'Traverse from HEAD' }, average: 'O(n)', worst: 'O(n)', explanation: { id: 'Node diperiksa satu per satu karena linked list tidak menyediakan random access.', en: 'Nodes are checked one by one because a linked list does not provide random access.' } },
    { structureId: 'stack', action: { id: 'Pencarian linear (bukan operasi inti)', en: 'Linear scan (not a core operation)' }, average: 'O(n)', worst: 'O(n)', explanation: { id: 'Untuk mencari elemen non-TOP, elemen harus diperiksa satu per satu; operasi utama Stack tetap Push, Pop, dan Peek.', en: 'Finding a non-TOP element requires checking items one by one; the Stack’s core operations remain Push, Pop, and Peek.' } },
    { structureId: 'queue', action: { id: 'Pencarian linear (bukan operasi inti)', en: 'Linear scan (not a core operation)' }, average: 'O(n)', worst: 'O(n)', explanation: { id: 'Pencarian bukan operasi inti FIFO; elemen perlu diperiksa sepanjang antrean.', en: 'Search is not a core FIFO operation; elements must be checked through the queue.' } },
    { structureId: 'tree', action: { id: 'Search berdasarkan key', en: 'Search by key' }, average: 'O(log n)', worst: 'O(n)', explanation: { id: 'Rata-rata pada BST relatif seimbang. BST yang miring dapat turun menjadi pencarian linear.', en: 'Average time assumes a reasonably balanced BST. A skewed BST can degrade to linear search.' } },
    { structureId: 'graph', action: { id: 'BFS / DFS (adjacency list)', en: 'BFS / DFS (adjacency list)' }, average: 'O(V + E)', worst: 'O(V + E)', explanation: { id: 'Traversal mengunjungi vertex dan edge yang dapat dijangkau dari titik awal.', en: 'Traversal visits the vertices and edges reachable from the starting point.' } },
  ],
};

export const STRUCTURE_LABELS: Record<DataStructureId, Record<Language, string>> = {
  array: { id: 'Array', en: 'Array' },
  'linked-list': { id: 'Linked List', en: 'Linked List' },
  stack: { id: 'Stack', en: 'Stack' },
  queue: { id: 'Queue', en: 'Queue' },
  tree: { id: 'Binary Search Tree', en: 'Binary Search Tree' },
  graph: { id: 'Graph', en: 'Graph' },
};
