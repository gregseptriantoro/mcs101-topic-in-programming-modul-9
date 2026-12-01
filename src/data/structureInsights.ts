import type { DataStructureId, Language } from '../types/simulation';

export interface StructureInsight {
  overview: Record<Language, string>;
  why: Record<Language, string>;
  whenToUse: Record<Language, string[]>;
  examples: Record<Language, string[]>;
  tradeoff: Record<Language, string>;
}

export const STRUCTURE_INSIGHTS: Record<DataStructureId, StructureInsight> = {
  array: {
    overview: {
      id: 'Array menyimpan elemen dalam urutan slot memori yang berdekatan. Setiap elemen dapat diakses melalui indeks numerik, biasanya dimulai dari 0.',
      en: 'An Array stores elements in an ordered sequence of contiguous memory slots. Each element can be accessed through a numeric index, usually starting at 0.',
    },
    why: {
      id: 'Array dibutuhkan ketika program perlu mengakses elemen berdasarkan posisi dengan cepat. Indeks memungkinkan alamat elemen dihitung langsung tanpa menelusuri elemen sebelumnya.',
      en: 'Arrays are useful when a program needs fast access to elements by position. An index lets the program calculate an element address directly without traversing earlier elements.',
    },
    whenToUse: {
      id: ['Saat jumlah elemen diketahui atau relatif stabil.', 'Saat akses berdasarkan indeks sering dilakukan.', 'Saat memproses kumpulan data berurutan seperti nilai mahasiswa atau pembacaan sensor.'],
      en: ['When the number of elements is known or relatively stable.', 'When index-based access is frequent.', 'When processing ordered collections such as student scores or sensor readings.'],
    },
    examples: {
      id: ['Daftar nilai mahasiswa yang diakses berdasarkan nomor urut.', 'Matriks dan data numerik.', 'Buffer gambar atau audio.'],
      en: ['Student scores accessed by position.', 'Matrices and numeric datasets.', 'Image or audio buffers.'],
    },
    tradeoff: {
      id: 'Akses indeks sangat cepat, tetapi penyisipan atau penghapusan di tengah dapat mengharuskan elemen lain bergeser. Array dinamis juga dapat membutuhkan realokasi ketika kapasitas bertambah.',
      en: 'Index access is very fast, but inserting or deleting in the middle may require shifting other elements. Dynamic arrays may also reallocate storage when capacity grows.',
    },
  },
  'linked-list': {
    overview: {
      id: 'Linked List tersusun dari node. Setiap node menyimpan data dan referensi ke node berikutnya; node terakhir menunjuk ke NULL.',
      en: 'A Linked List is made of nodes. Each node stores data and a reference to the next node; the last node points to NULL.',
    },
    why: {
      id: 'Linked List menyediakan cara menghubungkan elemen tanpa mengharuskan semua elemen berada bersebelahan di memori. Ini berguna untuk koleksi yang sering berubah, terutama ketika referensi node yang akan diubah sudah tersedia.',
      en: 'A Linked List connects elements without requiring them to occupy adjacent memory slots. This is useful for collections that change frequently, especially when a reference to the node being changed is already available.',
    },
    whenToUse: {
      id: ['Saat ukuran koleksi sering berubah.', 'Saat penyisipan atau penghapusan setelah node yang sudah diketahui sering dilakukan.', 'Saat membangun struktur lain seperti Stack, Queue, atau adjacency list Graph.'],
      en: ['When collection size changes frequently.', 'When insertion or deletion after a known node is frequent.', 'When building structures such as Stacks, Queues, or Graph adjacency lists.'],
    },
    examples: {
      id: ['Daftar putar yang menghubungkan item berikutnya.', 'Implementasi Stack atau Queue berbasis node.', 'Daftar tetangga pada adjacency list Graph.'],
      en: ['A playlist linking each item to the next.', 'Node-based Stack or Queue implementations.', 'Neighbor lists in a Graph adjacency list.'],
    },
    tradeoff: {
      id: 'Pencarian dan akses berdasarkan posisi memerlukan traversal dari HEAD. Setiap node juga membutuhkan ruang tambahan untuk menyimpan pointer atau referensi.',
      en: 'Searching and accessing by position require traversal from HEAD. Each node also needs extra memory for its pointer or reference.',
    },
  },
  stack: {
    overview: {
      id: 'Stack adalah struktur data linear dengan prinsip Last In, First Out (LIFO). Penambahan dan pengambilan elemen dilakukan pada satu ujung bernama TOP.',
      en: 'A Stack is a linear data structure that follows Last In, First Out (LIFO). Elements are added and removed at one end called TOP.',
    },
    why: {
      id: 'Stack dibutuhkan ketika urutan pengerjaan harus dibalik: pekerjaan yang paling baru masuk harus diselesaikan terlebih dahulu. Pola ini muncul dalam pemanggilan fungsi, undo, dan algoritma backtracking.',
      en: 'A Stack is needed when processing order must be reversed: the most recently added task must be handled first. This pattern appears in function calls, undo actions, and backtracking algorithms.',
    },
    whenToUse: {
      id: ['Saat menerapkan Undo atau riwayat aksi terbaru.', 'Saat mengelola pemanggilan fungsi dan rekursi.', 'Saat mengevaluasi ekspresi atau menjalankan backtracking.'],
      en: ['When implementing Undo or recent-action history.', 'When managing function calls and recursion.', 'When evaluating expressions or running backtracking algorithms.'],
    },
    examples: {
      id: ['Call stack pada program.', 'Undo pada editor teks.', 'Pemeriksaan tanda kurung dan evaluasi ekspresi.'],
      en: ['A program call stack.', 'Undo in a text editor.', 'Parenthesis checking and expression evaluation.'],
    },
    tradeoff: {
      id: 'Operasi Push dan Pop sederhana dan cepat, tetapi akses normal hanya tersedia pada elemen TOP. Stack juga perlu menangani kondisi penuh (overflow) atau kosong (underflow).',
      en: 'Push and Pop are simple and fast, but normal access is limited to the TOP element. A Stack must also handle full (overflow) and empty (underflow) conditions.',
    },
  },
  queue: {
    overview: {
      id: 'Queue adalah struktur data linear dengan prinsip First In, First Out (FIFO). Elemen baru masuk melalui REAR dan elemen yang diproses keluar melalui FRONT.',
      en: 'A Queue is a linear data structure that follows First In, First Out (FIFO). New elements enter at REAR and processed elements leave from FRONT.',
    },
    why: {
      id: 'Queue dibutuhkan ketika pekerjaan harus diproses sesuai urutan kedatangan. Struktur ini membantu mengatur antrean permintaan, tugas, atau pesan secara adil dan terprediksi.',
      en: 'A Queue is needed when work must be processed in arrival order. It helps organize requests, tasks, or messages into a predictable sequence.',
    },
    whenToUse: {
      id: ['Saat memproses pekerjaan berdasarkan urutan kedatangan.', 'Saat mengelola permintaan atau pesan yang menunggu giliran.', 'Saat menjalankan Breadth-First Search (BFS).'],
      en: ['When processing work in arrival order.', 'When managing requests or messages waiting for their turn.', 'When running Breadth-First Search (BFS).'],
    },
    examples: {
      id: ['Antrean pekerjaan printer.', 'Task queue pada sistem pemrosesan.', 'Antrean node dalam algoritma BFS.'],
      en: ['A printer job queue.', 'A task queue in a processing system.', 'The node queue in BFS.'],
    },
    tradeoff: {
      id: 'Queue standar hanya menambah data di REAR dan mengambil data dari FRONT. Implementasi berbasis array sebaiknya menggunakan circular buffer atau indeks FRONT agar Dequeue tidak perlu menggeser semua elemen.',
      en: 'A standard Queue adds at REAR and removes from FRONT. An array implementation should use a circular buffer or a FRONT index so Dequeue does not shift every element.',
    },
  },
  tree: {
    overview: {
      id: 'Binary Search Tree (BST) adalah struktur data hierarkis. Untuk setiap node, nilai pada subtree kiri lebih kecil dan nilai pada subtree kanan lebih besar, sesuai aturan implementasi.',
      en: 'A Binary Search Tree (BST) is a hierarchical structure. For each node, values in the left subtree are smaller and values in the right subtree are larger, according to the implementation rule.',
    },
    why: {
      id: 'BST dibutuhkan untuk menyimpan data dengan urutan yang dapat dimanfaatkan saat pencarian, penyisipan, dan penghapusan. Jika pohon tetap seimbang, operasi tersebut dapat mengurangi jumlah node yang perlu diperiksa.',
      en: 'A BST stores data in an order that can be used during search, insertion, and deletion. When the tree remains balanced, these operations can reduce the number of nodes that need to be examined.',
    },
    whenToUse: {
      id: ['Saat data perlu dicari sekaligus dipelihara dalam urutan.', 'Saat membutuhkan traversal terurut seperti Inorder.', 'Saat menggunakan implementasi BST yang seimbang untuk menjaga performa.'],
      en: ['When data must be searchable and maintained in order.', 'When ordered traversal such as Inorder is useful.', 'When using a balanced BST implementation to maintain performance.'],
    },
    examples: {
      id: ['Set atau map terurut berbasis pohon.', 'Pencarian data dengan rentang nilai.', 'Indeks terurut dalam aplikasi.'],
      en: ['Tree-based ordered sets or maps.', 'Searching data within value ranges.', 'Ordered indexes in applications.'],
    },
    tradeoff: {
      id: 'BST biasa dapat menjadi miring atau tidak seimbang sehingga operasi terburuk menjadi O(n). AVL Tree dan Red-Black Tree menggunakan aturan penyeimbangan untuk mengendalikan tinggi pohon.',
      en: 'A plain BST can become skewed or unbalanced, making worst-case operations O(n). AVL Trees and Red-Black Trees use balancing rules to control tree height.',
    },
  },
  graph: {
    overview: {
      id: 'Graph terdiri dari vertex (simpul) dan edge (sisi) yang menghubungkan simpul. Graph dapat berarah atau tidak berarah, berbobot atau tidak berbobot, dan dapat memiliki siklus.',
      en: 'A Graph consists of vertices (nodes) and edges that connect them. A Graph can be directed or undirected, weighted or unweighted, and may contain cycles.',
    },
    why: {
      id: 'Graph dibutuhkan untuk memodelkan hubungan yang tidak selalu linear atau hierarkis. Struktur ini menggambarkan jaringan, rute, ketergantungan, dan koneksi antar-entitas.',
      en: 'A Graph is needed to model relationships that are not necessarily linear or hierarchical. It represents networks, routes, dependencies, and connections between entities.',
    },
    whenToUse: {
      id: ['Saat objek memiliki hubungan banyak-ke-banyak.', 'Saat mencari jalur atau menjelajahi jaringan.', 'Saat merepresentasikan dependensi atau koneksi antar-entitas.'],
      en: ['When entities have many-to-many relationships.', 'When finding paths or exploring a network.', 'When representing dependencies or connections between entities.'],
    },
    examples: {
      id: ['Jaringan pertemanan pada media sosial.', 'Peta jalan dan pencarian rute.', 'Jaringan komputer serta dependensi tugas.'],
      en: ['Friend networks in social media.', 'Road maps and route finding.', 'Computer networks and task dependencies.'],
    },
    tradeoff: {
      id: 'Graph fleksibel untuk hubungan kompleks, tetapi pengelolaan vertex dan edge dapat membutuhkan memori dan algoritma traversal yang lebih rumit. Kompleksitas bergantung pada representasi seperti adjacency list atau adjacency matrix.',
      en: 'Graphs are flexible for complex relationships, but managing vertices and edges can require more memory and more involved traversal algorithms. Complexity depends on the representation, such as an adjacency list or adjacency matrix.',
    },
  },
};
