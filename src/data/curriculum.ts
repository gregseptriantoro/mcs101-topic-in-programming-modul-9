import { CurriculumTopic, DataStructureId } from '../types/simulation';

export const TOPIC_ORDER: DataStructureId[] = [
  'array',
  'linked-list',
  'stack',
  'queue',
  'tree',
  'graph',
];

export const CURRICULUM: Record<DataStructureId, CurriculumTopic> = {
  array: {
    id: 'array',
    priorityOrder: 1,
    name: { id: 'Array', en: 'Array' },
    shortDesc: {
      id: 'Akses elemen berdasarkan indeks.',
      en: 'Access elements directly by index.',
    },
    simTitle: { id: 'Simulasi Array', en: 'Array Simulation' },
    simDesc: {
      id: 'Array menyimpan elemen secara bersebelahan di memori. Setiap kotak memiliki nomor indeks mulai dari 0 sehingga pembacaan indeks bersifat instan O(1), namun penyisipan di tengah mengharuskan elemen lain bergeser.',
      en: 'An array stores elements in contiguous memory slots. Each slot has a zero-based index allowing instant O(1) random access, while inserting in the middle requires shifting subsequent elements.',
    },
    analogy: {
      id: 'Seperti loker bernomor urut: jika tahu nomor lokernya, Anda bisa langsung membukanya tanpa memeriksa satu per satu.',
      en: 'Like numbered lockers in a row: knowing the locker number lets you open it immediately without checking earlier ones.',
    },
    spaceComplexity: 'O(n)',
    complexities: [
      {
        operation: { id: 'Akses Indeks (Access)', en: 'Index Access' },
        average: 'O(1)',
        worst: 'O(1)',
        note: {
          id: 'Alamat memori dihitung langsung dari indeks.',
          en: 'Memory offset is computed directly from the index.',
        },
      },
      {
        operation: { id: 'Pencarian (Search)', en: 'Linear Search' },
        average: 'O(n)',
        worst: 'O(n)',
        note: {
          id: 'Memeriksa elemen satu per satu dari indeks 0.',
          en: 'Checks elements sequentially from index 0.',
        },
      },
      {
        operation: { id: 'Sisip di Indeks (Insert)', en: 'Insert at Index' },
        average: 'O(n)',
        worst: 'O(n)',
        note: {
          id: 'Elemen di sebelah kanan harus digeser.',
          en: 'Subsequent elements must shift right by one slot.',
        },
      },
      {
        operation: { id: 'Hapus di Indeks (Delete)', en: 'Delete at Index' },
        average: 'O(n)',
        worst: 'O(n)',
        note: {
          id: 'Elemen setelahnya digeser ke kiri menutup celah.',
          en: 'Following elements shift left to close the gap.',
        },
      },
    ],
    defaultPseudocode: [
      'function insertAt(arr, index, value):',
      '  if arr.length >= arr.capacity: return OVERFLOW',
      '  for i = arr.length - 1 down to index:',
      '    arr[i + 1] = arr[i]  // shift right',
      '  arr[index] = value',
      '  arr.length = arr.length + 1',
    ],
    quizzes: [
      {
        id: 'arr-q1',
        question: {
          id: 'Mengapa akses elemen array berdasarkan indeks (misal arr[3]) memiliki kompleksitas O(1)?',
          en: 'Why does accessing an array element by index (e.g. arr[3]) run in O(1) time?',
        },
        options: [
          {
            id: 'Karena elemen disimpan bersebelahan dan alamat dihitung langsung',
            en: 'Because elements sit in contiguous memory and the address is calculated directly',
          },
          {
            id: 'Karena array selalu terurut dari kecil ke besar',
            en: 'Because arrays are always sorted in ascending order',
          },
          {
            id: 'Karena array menggunakan pointer NEXT pada tiap elemen',
            en: 'Because arrays store a NEXT pointer on every element',
          },
        ],
        correctIndex: 0,
        explanation: {
          id: 'Tepat! Alamat memori dihitung dengan rumus base_address + (index * ukuran_elemen), sehingga tidak perlu menelusuri elemen sebelumnya.',
          en: 'Correct! Memory address is computed via base_address + (index * element_size), skipping traversal.',
        },
      },
      {
        id: 'arr-q2',
        question: {
          id: 'Apa yang terjadi saat kita menyisipkan angka baru di indeks 0 pada array berisi 5 elemen?',
          en: 'What happens when inserting a new value at index 0 of a 5-element array?',
        },
        options: [
          {
            id: 'Hanya indeks 0 yang ditimpa tanpa menggeser apa pun',
            en: 'Only index 0 is overwritten without shifting anything',
          },
          {
            id: 'Semua 5 elemen digeser ke kanan satu posisi terlebih dahulu',
            en: 'All 5 existing elements shift right by one position first',
          },
          {
            id: 'Elemen terakhir otomatis dihapus',
            en: 'The last element is automatically deleted',
          },
        ],
        correctIndex: 1,
        explanation: {
          id: 'Benar! Untuk menjaga urutan posisi, seluruh elemen dari akhir hingga indeks 0 harus digeser ke kanan.',
          en: 'Right! To preserve order, every element from the tail back to index 0 shifts right.',
        },
      },
      {
        id: 'arr-q3',
        question: {
          id: 'Berapa indeks elemen terakhir pada sebuah array dengan panjang N?',
          en: 'What is the index of the last element in a zero-indexed array of length N?',
        },
        options: [
          { id: 'N', en: 'N' },
          { id: 'N + 1', en: 'N + 1' },
          { id: 'N - 1', en: 'N - 1' },
        ],
        correctIndex: 2,
        explanation: {
          id: 'Karena indeks dimulai dari 0, elemen ke-N berada pada posisi N - 1.',
          en: 'Since indexing begins at 0, the Nth element resides at index N - 1.',
        },
      },
    ],
  },

  'linked-list': {
    id: 'linked-list',
    priorityOrder: 2,
    name: { id: 'Linked List', en: 'Linked List' },
    shortDesc: {
      id: 'Hubungkan setiap node ke node berikutnya.',
      en: 'Connect each node to the next node.',
    },
    simTitle: { id: 'Simulasi Linked List', en: 'Linked List Simulation' },
    simDesc: {
      id: 'Pada singly linked list, HEAD menunjuk ke node pertama. Setiap node menyimpan nilai dan referensi NEXT. NEXT pada node terakhir bernilai NULL.',
      en: 'In a singly linked list, HEAD points to the first node. Each node stores DATA and a NEXT reference. The last node points NEXT to NULL.',
    },
    analogy: {
      id: 'Seperti perburuan harta karun: setiap petunjuk memberi tahu lokasi petunjuk berikutnya hingga Anda mencapai titik akhir (NULL).',
      en: 'Like a treasure hunt: each clue points to the location of the next clue until you reach the end (NULL).',
    },
    spaceComplexity: 'O(n)',
    complexities: [
      {
        operation: { id: 'Tambah di Awal (Prepend)', en: 'Insert at Head' },
        average: 'O(1)',
        worst: 'O(1)',
        note: {
          id: 'Langsung mengarahkan node baru ke HEAD lama.',
          en: 'Directly points the new node to the current HEAD.',
        },
      },
      {
        operation: { id: 'Tambah di Akhir (Append)', en: 'Append to Tail' },
        average: 'O(n)',
        worst: 'O(n)',
        note: {
          id: 'Menelusuri dari HEAD sampai node dengan NEXT == NULL.',
          en: 'Traverses from HEAD until reaching NEXT == NULL.',
        },
      },
      {
        operation: { id: 'Cari Nilai (Search)', en: 'Search Value' },
        average: 'O(n)',
        worst: 'O(n)',
        note: {
          id: 'Mengikuti pointer NEXT secara berurutan.',
          en: 'Follows NEXT pointers sequentially.',
        },
      },
      {
        operation: { id: 'Hapus Nilai (Delete)', en: 'Delete Value' },
        average: 'O(n)',
        worst: 'O(n)',
        note: {
          id: 'Mencari node target lalu mengubah NEXT node sebelumnya.',
          en: 'Finds target and rewires the predecessor NEXT pointer.',
        },
      },
    ],
    defaultPseudocode: [
      'function append(head, value):',
      '  newNode = Node(value, next = NULL)',
      '  if head == NULL: return newNode',
      '  curr = head',
      '  while curr.next != NULL:',
      '    curr = curr.next',
      '  curr.next = newNode',
    ],
    quizzes: [
      {
        id: 'll-q1',
        question: {
          id: 'Apa nilai pointer NEXT pada node terakhir dalam sebuah singly linked list?',
          en: 'What does the NEXT pointer of the last node hold in a singly linked list?',
        },
        options: [
          { id: 'Menunjuk ke nilai 0', en: 'Points to integer 0' },
          { id: 'NULL (menandakan akhir rantai)', en: 'NULL (marking the end of the list)' },
          { id: 'Kembali menunjuk ke HEAD secara default', en: 'Points back to HEAD by default' },
        ],
        correctIndex: 1,
        explanation: {
          id: 'Benar! NULL menandakan bahwa tidak ada lagi node berikutnya di dalam rantai.',
          en: 'Correct! NULL signals that no further nodes follow in the chain.',
        },
      },
      {
        id: 'll-q2',
        question: {
          id: 'Mengapa pencarian elemen pada linked list membutuhkan waktu O(n) meski kita tahu posisinya?',
          en: 'Why does finding the k-th element in a linked list take O(n) time?',
        },
        options: [
          {
            id: 'Harus menelusuri pointer NEXT satu per satu dari HEAD',
            en: 'You must follow NEXT pointers one by one starting from HEAD',
          },
          {
            id: 'Linked list menyimpan data dalam disk, bukan RAM',
            en: 'Linked lists store data on disk instead of RAM',
          },
          {
            id: 'Setiap node selalu diurutkan ulang saat dicari',
            en: 'Every node is re-sorted during lookup',
          },
        ],
        correctIndex: 0,
        explanation: {
          id: 'Tepat! Node linked list tersebar di memori sehingga tidak mendukung akses langsung via indeks seperti array.',
          en: 'Exactly! Nodes are scattered in memory, so random index arithmetic is impossible.',
        },
      },
      {
        id: 'll-q3',
        question: {
          id: 'Saat menghapus node di tengah linked list, langkah kunci apa yang dilakukan?',
          en: 'When deleting a middle node in a linked list, what is the key pointer update?',
        },
        options: [
          {
            id: 'Menggeser semua nilai node di belakangnya ke kiri',
            en: 'Shifting all subsequent node values left',
          },
          {
            id: 'Mengubah prev.next agar langsung menunjuk ke target.next',
            en: 'Updating prev.next to point directly to target.next',
          },
          {
            id: 'Menghapus HEAD lalu membangun ulang list',
            en: 'Deleting HEAD and rebuilding the list',
          },
        ],
        correctIndex: 1,
        explanation: {
          id: 'Benar! Cukup arahkan pointer NEXT dari node sebelumnya melewati node yang dihapus.',
          en: 'Right! Bypass the target node by pointing prev.next to target.next.',
        },
      },
    ],
  },

  stack: {
    id: 'stack',
    priorityOrder: 3,
    name: { id: 'Stack', en: 'Stack' },
    shortDesc: {
      id: 'Elemen terakhir yang masuk keluar lebih dulu.',
      en: 'Last element in is the first element out.',
    },
    simTitle: { id: 'Simulasi Stack (LIFO)', en: 'Stack Simulation (LIFO)' },
    simDesc: {
      id: 'Stack bekerja dengan prinsip Last-In, First-Out (LIFO). Semua operasi Push (tambah) dan Pop (ambil) hanya terjadi di satu ujung teratas yang ditunjuk oleh pointer TOP.',
      en: 'A stack follows the Last-In, First-Out (LIFO) principle. Both Push (insert) and Pop (remove) happen exclusively at the single end tracked by the TOP pointer.',
    },
    analogy: {
      id: 'Seperti tumpukan piring di kafetaria: piring yang paling terakhir diletakkan di atas adalah yang pertama kali diambil.',
      en: 'Like a stack of plates: the last plate placed on top is always the first one picked up.',
    },
    spaceComplexity: 'O(n)',
    complexities: [
      {
        operation: { id: 'Push (Tambah ke TOP)', en: 'Push onto TOP' },
        average: 'O(1)',
        worst: 'O(1)',
        note: {
          id: 'Menaruh elemen di atas TOP tanpa menggeser elemen lain.',
          en: 'Places element onto TOP without shifting others.',
        },
      },
      {
        operation: { id: 'Pop (Ambil dari TOP)', en: 'Pop from TOP' },
        average: 'O(1)',
        worst: 'O(1)',
        note: {
          id: 'Mengambil elemen teratas dan menurunkan TOP.',
          en: 'Removes the top element and decrements TOP.',
        },
      },
      {
        operation: { id: 'Peek (Lihat TOP)', en: 'Peek TOP' },
        average: 'O(1)',
        worst: 'O(1)',
        note: {
          id: 'Membaca nilai TOP tanpa mengubah struktur stack.',
          en: 'Reads the TOP value without modifying the stack.',
        },
      },
    ],
    defaultPseudocode: [
      'function push(stack, value):',
      '  if stack.size == stack.capacity:',
      '    raise STACK_OVERFLOW',
      '  stack.top = stack.top + 1',
      '  stack[stack.top] = value',
    ],
    quizzes: [
      {
        id: 'stk-q1',
        question: {
          id: 'Jika kita melakukan Push(10), Push(20), Push(30), lalu Pop() satu kali, nilai apa yang keluar?',
          en: 'If we run Push(10), Push(20), Push(30), and then Pop() once, which value is removed?',
        },
        options: [
          { id: '10', en: '10' },
          { id: '20', en: '20' },
          { id: '30', en: '30' },
        ],
        correctIndex: 2,
        explanation: {
          id: 'Karena sifat LIFO (Last-In First-Out), 30 adalah elemen terakhir yang masuk sehingga keluar lebih dulu.',
          en: 'Under LIFO (Last-In First-Out), 30 was pushed last so it is popped first.',
        },
      },
      {
        id: 'stk-q2',
        question: {
          id: 'Kondisi apa yang terjadi jika kita memanggil Pop() pada Stack yang sedang kosong?',
          en: 'What error condition occurs when calling Pop() on an empty Stack?',
        },
        options: [
          { id: 'Stack Overflow', en: 'Stack Overflow' },
          { id: 'Stack Underflow', en: 'Stack Underflow' },
          { id: 'Null Pointer Cycle', en: 'Null Pointer Cycle' },
        ],
        correctIndex: 1,
        explanation: {
          id: 'Stack Underflow terjadi ketika mencoba mengambil data dari tumpukan yang kosong, sedangkan Overflow terjadi saat penuh.',
          en: 'Stack Underflow happens when popping an empty stack, whereas Overflow happens when pushing to a full stack.',
        },
      },
      {
        id: 'stk-q3',
        question: {
          id: 'Manakah contoh penerapan nyata struktur data Stack dalam pemrograman?',
          en: 'Which is a classic real-world use case for a Stack?',
        },
        options: [
          {
            id: 'Fitur Undo/Redo dan Call Stack fungsi',
            en: 'Undo/Redo history and function Call Stack',
          },
          {
            id: 'Antrean pencetakan dokumen di printer',
            en: 'Document print job spooling queue',
          },
          {
            id: 'Pencarian rute terpendek peta jalan',
            en: 'Shortest road map pathfinding',
          },
        ],
        correctIndex: 0,
        explanation: {
          id: 'Tepat! Aksi terbaru saat mengetik harus dibatalkan lebih dulu (Undo), begitu pula pemanggilan fungsi bersarang.',
          en: 'Correct! Most recent edits are undone first, and nested function calls unwind in reverse order.',
        },
      },
    ],
  },

  queue: {
    id: 'queue',
    priorityOrder: 4,
    name: { id: 'Queue', en: 'Queue' },
    shortDesc: {
      id: 'Elemen pertama yang masuk keluar lebih dulu.',
      en: 'First element in is the first element out.',
    },
    simTitle: { id: 'Simulasi Queue (FIFO)', en: 'Queue Simulation (FIFO)' },
    simDesc: {
      id: 'Queue menerapkan prinsip First-In, First-Out (FIFO). Data baru masuk melalui ujung belakang (REAR) melalui operasi Enqueue, dan keluar melalui ujung depan (FRONT) lewat Dequeue.',
      en: 'A queue follows First-In, First-Out (FIFO). New items enter at the REAR via Enqueue and depart from the FRONT via Dequeue.',
    },
    analogy: {
      id: 'Seperti antrean kasir: pelanggan yang datang paling awal dilayani dan selesai terlebih dahulu.',
      en: 'Like a checkout line: the first person to arrive in line is served first.',
    },
    spaceComplexity: 'O(n)',
    complexities: [
      {
        operation: { id: 'Enqueue (Masuk di REAR)', en: 'Enqueue at REAR' },
        average: 'O(1)',
        worst: 'O(1)',
        note: {
          id: 'Menambahkan elemen di posisi REAR.',
          en: 'Appends element at the REAR pointer.',
        },
      },
      {
        operation: { id: 'Dequeue (Keluar dari FRONT)', en: 'Dequeue from FRONT' },
        average: 'O(1)*',
        worst: 'O(1)*',
        note: {
          id: 'O(1) dengan pointer FRONT / circular buffer.',
          en: 'O(1) using FRONT pointer or circular buffer.',
        },
      },
      {
        operation: { id: 'Peek Front', en: 'Peek Front' },
        average: 'O(1)',
        worst: 'O(1)',
        note: {
          id: 'Melihat elemen paling depan tanpa menghapusnya.',
          en: 'Inspects the FRONT element without removing it.',
        },
      },
    ],
    defaultPseudocode: [
      'function enqueue(queue, value):',
      '  if queue.size == queue.capacity:',
      '    raise QUEUE_FULL',
      '  queue.rear = queue.rear + 1',
      '  queue[queue.rear] = value',
    ],
    quizzes: [
      {
        id: 'que-q1',
        question: {
          id: 'Prinsip utama yang digunakan struktur data Queue adalah...',
          en: 'What core ordering principle governs a Queue?',
        },
        options: [
          { id: 'LIFO (Last-In, First-Out)', en: 'LIFO (Last-In, First-Out)' },
          { id: 'FIFO (First-In, First-Out)', en: 'FIFO (First-In, First-Out)' },
          { id: 'Random Access', en: 'Random Access' },
        ],
        correctIndex: 1,
        explanation: {
          id: 'Queue selalu memproses data berdasarkan urutan kedatangan (First-In, First-Out).',
          en: 'Queues always process elements in arrival order (First-In, First-Out).',
        },
      },
      {
        id: 'que-q2',
        question: {
          id: 'Di ujung manakah elemen baru ditambahkan saat operasi Enqueue?',
          en: 'At which end is a new element added during an Enqueue operation?',
        },
        options: [
          { id: 'FRONT (Depan)', en: 'FRONT' },
          { id: 'REAR (Belakang)', en: 'REAR' },
          { id: 'Tengah antrean', en: 'Middle of the queue' },
        ],
        correctIndex: 1,
        explanation: {
          id: 'Enqueue selalu menambahkan elemen baru di bagian belakang (REAR), sementara Dequeue mengambil dari FRONT.',
          en: 'Enqueue appends to the REAR, while Dequeue removes from the FRONT.',
        },
      },
      {
        id: 'que-q3',
        question: {
          id: 'Algoritma penelusuran Graph mana yang secara alami memanfaatkan Queue?',
          en: 'Which Graph traversal algorithm naturally relies on a Queue?',
        },
        options: [
          { id: 'Breadth-First Search (BFS)', en: 'Breadth-First Search (BFS)' },
          { id: 'Depth-First Search (DFS)', en: 'Depth-First Search (DFS)' },
          { id: 'Quick Sort', en: 'Quick Sort' },
        ],
        correctIndex: 0,
        explanation: {
          id: 'BFS mengunjungi simpul lapis demi lapis (level-order) menggunakan Queue untuk mencatat tetangga yang menunggu giliran.',
          en: 'BFS explores vertices level-by-level using a Queue to hold discovered neighbors.',
        },
      },
    ],
  },

  tree: {
    id: 'tree',
    priorityOrder: 5,
    name: { id: 'Tree', en: 'Tree' },
    shortDesc: {
      id: 'Atur elemen dalam hierarki bercabang.',
      en: 'Organize elements in a branching hierarchy.',
    },
    simTitle: {
      id: 'Simulasi Binary Search Tree (BST)',
      en: 'Binary Search Tree Simulation',
    },
    simDesc: {
      id: 'Pada Binary Search Tree, setiap node memiliki maksimal dua anak (Left & Right). Nilai lebih kecil selalu diarahkan ke cabang kiri, sedangkan nilai lebih besar ke cabang kanan.',
      en: 'In a Binary Search Tree, each node has at most two children (Left & Right). Smaller values route to the left subtree and larger values route to the right subtree.',
    },
    analogy: {
      id: 'Seperti bagan silsilah atau folder komputer bercabang yang memudahkan pencarian cepat dengan membelah pilihan menjadi dua di tiap langkah.',
      en: 'Like a family tree or nested folders where each decision splits the search space in half.',
    },
    spaceComplexity: 'O(n)',
    complexities: [
      {
        operation: { id: 'Sisip Node (Insert)', en: 'Insert Node' },
        average: 'O(log n)',
        worst: 'O(n)',
        note: {
          id: 'Seimbang O(log n), miring (skewed) menjadi O(n).',
          en: 'O(log n) when balanced; O(n) if skewed.',
        },
      },
      {
        operation: { id: 'Cari Node (Search)', en: 'Search Node' },
        average: 'O(log n)',
        worst: 'O(n)',
        note: {
          id: 'Membandingkan nilai di tiap cabang kiri/kanan.',
          en: 'Discards half the remaining tree at each balanced step.',
        },
      },
      {
        operation: { id: 'Traversal (Inorder)', en: 'Inorder Traversal' },
        average: 'O(n)',
        worst: 'O(n)',
        note: {
          id: 'Mengunjungi Left → Node → Right menghasilkan data terurut.',
          en: 'Visits Left → Node → Right, yielding sorted values.',
        },
      },
    ],
    defaultPseudocode: [
      'function insertBST(node, value):',
      '  if node == NULL: return Node(value)',
      '  if value < node.value:',
      '    node.left = insertBST(node.left, value)',
      '  else if value > node.value:',
      '    node.right = insertBST(node.right, value)',
      '  return node',
    ],
    quizzes: [
      {
        id: 'tree-q1',
        question: {
          id: 'Jika root BST bernilai 30 dan kita menyisipkan angka 18, ke cabang mana 18 diarahkan?',
          en: 'If a BST root holds 30 and we insert 18, which branch does 18 take?',
        },
        options: [
          { id: 'Cabang kiri (Left Child)', en: 'Left Child branch' },
          { id: 'Cabang kanan (Right Child)', en: 'Right Child branch' },
          { id: 'Menggantikan posisi Root', en: 'Replaces Root immediately' },
        ],
        correctIndex: 0,
        explanation: {
          id: 'Karena 18 < 30, aturan Binary Search Tree selalu menempatkannya di subtree kiri.',
          en: 'Since 18 < 30, the BST invariant routes it into the left subtree.',
        },
      },
      {
        id: 'tree-q2',
        question: {
          id: 'Penelusuran BST manakah yang menghasilkan urutan angka dari kecil ke besar?',
          en: 'Which BST traversal visits values in sorted ascending order?',
        },
        options: [
          { id: 'Preorder (Root-Left-Right)', en: 'Preorder (Root-Left-Right)' },
          { id: 'Inorder (Left-Root-Right)', en: 'Inorder (Left-Root-Right)' },
          { id: 'Postorder (Left-Right-Root)', en: 'Postorder (Left-Right-Root)' },
        ],
        correctIndex: 1,
        explanation: {
          id: 'Inorder traversal mengunjungi semua nilai lebih kecil di kiri terlebih dahulu, lalu node saat ini, lalu nilai lebih besar di kanan.',
          en: 'Inorder visits smaller left nodes first, then the current node, then larger right nodes.',
        },
      },
      {
        id: 'tree-q3',
        question: {
          id: 'Node pada Tree yang tidak memiliki anak (Left dan Right bernilai NULL) disebut...',
          en: 'What is a Tree node with no children (both Left and Right are NULL) called?',
        },
        options: [
          { id: 'Root Node', en: 'Root Node' },
          { id: 'Leaf Node (Simpul Daun)', en: 'Leaf Node' },
          { id: 'Parent Node', en: 'Parent Node' },
        ],
        correctIndex: 1,
        explanation: {
          id: 'Simpul yang berada di ujung paling bawah tanpa cabang anak disebut Leaf Node.',
          en: 'Terminal nodes at the bottom with zero children are called Leaf Nodes.',
        },
      },
    ],
  },

  graph: {
    id: 'graph',
    priorityOrder: 6,
    name: { id: 'Graph', en: 'Graph' },
    shortDesc: {
      id: 'Modelkan hubungan antarsimpul dengan sisi.',
      en: 'Model relationships between vertices with edges.',
    },
    simTitle: { id: 'Simulasi Graph (BFS & DFS)', en: 'Graph Simulation (BFS & DFS)' },
    simDesc: {
      id: 'Graph terdiri dari himpunan simpul (Vertex) dan sisi penghubung (Edge). Berbeda dengan Tree, Graph dapat memiliki siklus dan koneksi bebas antar simpul untuk memodelkan jaringan.',
      en: 'A graph consists of vertices (nodes) connected by edges. Unlike a Tree, a Graph can contain cycles and arbitrary connections to model real-world networks.',
    },
    analogy: {
      id: 'Seperti peta rute kota atau jaringan pertemanan media sosial, di mana persimpangan adalah simpul dan jalan penghubungnya adalah sisi.',
      en: 'Like a city transit map or social network, where intersections/people are vertices and roads/friendships are edges.',
    },
    spaceComplexity: 'O(V + E)',
    complexities: [
      {
        operation: { id: 'BFS (Breadth-First)', en: 'BFS Traversal' },
        average: 'O(V + E)',
        worst: 'O(V + E)',
        note: {
          id: 'Mengunjungi simpul bertahap lapis demi lapis menggunakan Queue.',
          en: 'Explores vertices layer by layer using a Queue.',
        },
      },
      {
        operation: { id: 'DFS (Depth-First)', en: 'DFS Traversal' },
        average: 'O(V + E)',
        worst: 'O(V + E)',
        note: {
          id: 'Menelusuri satu jalur sedalam mungkin memakai Stack/rekursi.',
          en: 'Explores as deep as possible along each branch via Stack.',
        },
      },
      {
        operation: { id: 'Tambah Sisi (Add Edge)', en: 'Add Edge' },
        average: 'O(1)',
        worst: 'O(1)',
        note: {
          id: 'Menambahkan koneksi baru pada adjacency list.',
          en: 'Appends connection to the vertex adjacency list.',
        },
      },
    ],
    defaultPseudocode: [
      'function BFS(graph, start):',
      '  queue = [start], visited = {start}',
      '  while queue is not empty:',
      '    curr = queue.dequeue()',
      '    for neighbor in graph.neighbors(curr):',
      '      if neighbor not in visited:',
      '        visited.add(neighbor); queue.enqueue(neighbor)',
    ],
    quizzes: [
      {
        id: 'grp-q1',
        question: {
          id: 'Dua komponen utama pembentuk struktur data Graph adalah...',
          en: 'What are the two fundamental building blocks of a Graph?',
        },
        options: [
          { id: 'Head dan Tail', en: 'Head and Tail' },
          { id: 'Vertex (Simpul) dan Edge (Sisi)', en: 'Vertices (Nodes) and Edges' },
          { id: 'Index dan Capacity', en: 'Index and Capacity' },
        ],
        correctIndex: 1,
        explanation: {
          id: 'Graph selalu didefinisikan sebagai G = (V, E), yaitu himpunan simpul (Vertex) dan sisi penghubung (Edge).',
          en: 'A graph is formally G = (V, E): a set of Vertices and connecting Edges.',
        },
      },
      {
        id: 'grp-q2',
        question: {
          id: 'Apa perbedaan utama antara Graph dan Tree?',
          en: 'What is the main structural difference between a Graph and a Tree?',
        },
        options: [
          {
            id: 'Graph boleh memiliki siklus (cycle) dan tanpa root tunggal',
            en: 'A Graph can contain cycles and has no mandatory single root',
          },
          {
            id: 'Tree tidak memiliki sisi penghubung',
            en: 'A Tree has no connecting edges',
          },
          {
            id: 'Graph hanya boleh memiliki 2 cabang per simpul',
            en: 'A Graph allows at most 2 edges per vertex',
          },
        ],
        correctIndex: 0,
        explanation: {
          id: 'Tree sebenarnya adalah jenis khusus dari Graph yang terhubung dan asiklik (tidak membentuk lingkaran tertutup).',
          en: 'A Tree is actually a special connected acyclic Graph; general Graphs allow cycles.',
        },
      },
      {
        id: 'grp-q3',
        question: {
          id: 'Berapa kompleksitas waktu standar untuk algoritma BFS dan DFS pada adjacency list?',
          en: 'What is the standard time complexity of BFS and DFS using an adjacency list?',
        },
        options: [
          { id: 'O(1)', en: 'O(1)' },
          { id: 'O(V + E)', en: 'O(V + E)' },
          { id: 'O(V² × E)', en: 'O(V² × E)' },
        ],
        correctIndex: 1,
        explanation: {
          id: 'Setiap simpul (V) dan sisi (E) dikunjungi paling banyak satu kali sehingga kompleksitasnya linear O(V + E).',
          en: 'Each vertex (V) and edge (E) is inspected once, yielding linear O(V + E) time.',
        },
      },
    ],
  },
};
