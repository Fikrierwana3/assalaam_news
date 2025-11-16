# 📚 Materi Queue - Struktur Data

**Tanggal:** 01 Desember 2025  
**Topik:** Queue (Antrian)  
**Metode:** Ceramah & Praktek Coding

---

## 📋 Daftar Isi

1. [Tentang Materi](#tentang-materi)
2. [Struktur Folder](#struktur-folder)
3. [Cara Menggunakan](#cara-menggunakan)
4. [Materi Pembelajaran](#materi-pembelajaran)
5. [Contoh Kode](#contoh-kode)
6. [Tugas](#tugas)
7. [Referensi](#referensi)

---

## 🎯 Tentang Materi

Materi ini membahas tentang **Queue (Antrian)**, salah satu struktur data fundamental dalam ilmu komputer. Queue mengikuti prinsip **FIFO (First In First Out)** dimana elemen yang pertama masuk akan menjadi elemen yang pertama keluar.

### Bahan Kajian:
- ✅ Definisi Queue
- ✅ Deklarasi Queue (Array & Linked List)
- ✅ Circular Queue
- ✅ Aplikasi Queue dalam dunia nyata
- ✅ Studi Kasus & Implementasi

---

## 📁 Struktur Folder

```
materi-queue/
├── index.html              # Slide presentasi utama
├── README.md              # Dokumentasi ini
├── css/
│   └── custom.css         # Styling untuk presentasi
├── js/
│   └── custom.js          # JavaScript untuk presentasi
└── examples/
    ├── queue-array.js           # Implementasi Queue dengan Array
    ├── queue-linkedlist.js      # Implementasi Queue dengan Linked List
    ├── circular-queue.js        # Implementasi Circular Queue
    ├── case-study-bank.js       # Studi Kasus: Sistem Antrian Bank
    └── case-study-printer.js    # Studi Kasus: Print Queue System
```

---

## 🚀 Cara Menggunakan

### 1. Membuka Presentasi

Buka file `index.html` di browser:

```bash
# Jika menggunakan server lokal
cd public/materi-queue
python -m http.server 8000
# Buka browser: http://localhost:8000

# Atau langsung buka file
open index.html  # Mac
start index.html # Windows
xdg-open index.html # Linux
```

### 2. Navigasi Presentasi

**Keyboard Shortcuts:**
- `→` atau `Space` : Slide berikutnya
- `←` : Slide sebelumnya
- `ESC` atau `O` : Overview mode
- `F` : Fullscreen
- `P` : Print
- `H` : Kembali ke slide awal
- `?` : Help

### 3. Menjalankan Contoh Kode

Semua contoh kode bisa dijalankan dengan Node.js:

```bash
# Queue dengan Array
node examples/queue-array.js

# Queue dengan Linked List
node examples/queue-linkedlist.js

# Circular Queue
node examples/circular-queue.js

# Studi Kasus: Bank
node examples/case-study-bank.js

# Studi Kasus: Printer
node examples/case-study-printer.js
```

---

## 📖 Materi Pembelajaran

### 1. Definisi Queue

Queue adalah struktur data linear yang mengikuti prinsip **FIFO (First In First Out)**. Elemen yang pertama masuk akan menjadi elemen yang pertama keluar.

**Analogi:** Seperti antrian di kasir, orang yang datang pertama akan dilayani pertama.

### 2. Operasi Dasar Queue

| Operasi | Deskripsi | Time Complexity |
|---------|-----------|-----------------|
| `enqueue(x)` | Menambahkan elemen x ke belakang queue | O(1) |
| `dequeue()` | Menghapus dan mengembalikan elemen depan | O(1) |
| `peek()` | Melihat elemen depan tanpa menghapus | O(1) |
| `isEmpty()` | Mengecek apakah queue kosong | O(1) |
| `size()` | Mendapatkan jumlah elemen | O(1) |

### 3. Implementasi Queue

#### a. Queue dengan Array
- ✅ Sederhana dan mudah dipahami
- ✅ Memory contiguous (cache-friendly)
- ❌ Fixed size (ukuran tetap)
- ❌ Wasted space setelah dequeue

#### b. Queue dengan Linked List
- ✅ Dynamic size (ukuran dinamis)
- ✅ Tidak ada wasted space
- ✅ Bisa tumbuh sesuai kebutuhan
- ❌ Memory overhead untuk pointer
- ❌ Implementasi lebih kompleks

#### c. Circular Queue
- ✅ Mengatasi wasted space pada array
- ✅ Memanfaatkan seluruh kapasitas array
- ✅ Cocok untuk buffer dengan size tetap
- ✅ Operasi tetap O(1)

### 4. Aplikasi Queue

Queue digunakan dalam banyak aplikasi:

- 💻 **Operating Systems:** CPU Scheduling, Process Management
- 🌐 **Networking:** Router Packet Queue, Request Handling
- 🖨️ **Printing:** Print Queue Management
- 🎮 **Gaming:** Turn-based Games, Matchmaking
- 📱 **Applications:** Message Queue, Task Scheduling
- 🔍 **Algorithms:** Breadth-First Search (BFS)

---

## 💻 Contoh Kode

### Queue dengan Array

```javascript
class QueueArray {
    constructor(size) {
        this.items = new Array(size);
        this.front = -1;
        this.rear = -1;
        this.size = size;
    }

    enqueue(element) {
        if (this.isFull()) return false;
        if (this.front === -1) this.front = 0;
        this.rear++;
        this.items[this.rear] = element;
        return true;
    }

    dequeue() {
        if (this.isEmpty()) return null;
        const element = this.items[this.front];
        if (this.front === this.rear) {
            this.front = -1;
            this.rear = -1;
        } else {
            this.front++;
        }
        return element;
    }
}
```

### Queue dengan Linked List

```javascript
class Node {
    constructor(data) {
        this.data = data;
        this.next = null;
    }
}

class QueueLinkedList {
    constructor() {
        this.front = null;
        this.rear = null;
        this.length = 0;
    }

    enqueue(data) {
        const newNode = new Node(data);
        if (this.isEmpty()) {
            this.front = newNode;
            this.rear = newNode;
        } else {
            this.rear.next = newNode;
            this.rear = newNode;
        }
        this.length++;
    }

    dequeue() {
        if (this.isEmpty()) return null;
        const data = this.front.data;
        this.front = this.front.next;
        if (this.front === null) this.rear = null;
        this.length--;
        return data;
    }
}
```

### Circular Queue

```javascript
class CircularQueue {
    constructor(size) {
        this.items = new Array(size);
        this.front = -1;
        this.rear = -1;
        this.size = size;
    }

    enqueue(element) {
        if (this.isFull()) return false;
        if (this.isEmpty()) {
            this.front = 0;
            this.rear = 0;
        } else {
            this.rear = (this.rear + 1) % this.size;  // Circular!
        }
        this.items[this.rear] = element;
        return true;
    }

    dequeue() {
        if (this.isEmpty()) return null;
        const element = this.items[this.front];
        if (this.front === this.rear) {
            this.front = -1;
            this.rear = -1;
        } else {
            this.front = (this.front + 1) % this.size;  // Circular!
        }
        return element;
    }
}
```

---

## 📝 Tugas

### Tugas 1: Sistem Antrian Rumah Sakit 🏥

Implementasikan sistem antrian rumah sakit dengan 3 prioritas:
- **Emergency (Merah)** - Prioritas tertinggi
- **Urgent (Kuning)** - Prioritas menengah
- **Normal (Hijau)** - Prioritas normal

**Requirements:**
- Gunakan 3 queue terpisah untuk setiap prioritas
- Pasien emergency selalu dilayani terlebih dahulu
- Implementasikan method: `registerPatient()`, `callNextPatient()`, `displayAllQueues()`, `getWaitingStats()`

### Tugas 2: Circular Buffer untuk Sensor Data 📡

Implementasikan circular buffer untuk menyimpan data sensor suhu dengan kapasitas maksimal 10 data.

**Requirements:**
- Gunakan Circular Queue dengan size 10
- Setiap data berisi: timestamp, temperature, location
- Implementasikan method: `addReading()`, `getLatestReading()`, `getAverageTemp()`, `displayAllReadings()`

### Tugas 3: Task Scheduler ⚙️

Buat task scheduler sederhana yang menjalankan tasks secara berurutan.

**Requirements:**
- Gunakan Queue untuk menyimpan tasks
- Setiap task berisi: taskName, duration, callback
- Implementasikan method: `addTask()`, `executeNext()`, `executeAll()`, `getTotalDuration()`
- Simulasikan eksekusi dengan setTimeout

### Bonus Challenge: Multi-Level Queue 🌟

Implementasikan Multi-Level Queue untuk CPU Scheduling dengan 3 level prioritas.

**Requirements:**
- Level 1 (High): Time Quantum = 2ms
- Level 2 (Medium): Time Quantum = 4ms
- Level 3 (Low): Time Quantum = 8ms
- Jika process tidak selesai, turun ke level berikutnya
- Implementasikan Round Robin scheduling per level
- Tampilkan Gantt Chart eksekusi

**Bonus Point:** +20 jika berhasil!

---

## 📊 Kriteria Penilaian

| Aspek | Bobot | Keterangan |
|-------|-------|------------|
| **Correctness** | 40% | Program berjalan dengan benar |
| **Code Quality** | 25% | Clean code, readable, well-structured |
| **Implementation** | 20% | Menggunakan Queue dengan tepat |
| **Documentation** | 10% | Komentar dan penjelasan kode |
| **Creativity** | 5% | Fitur tambahan dan UI |

**Deadline:** 08 Desember 2025, 23:59 WIB  
**Submit:** Email ke [email protected]  
**Format:** ZIP file (nama_npm_tugas_queue.zip)

---

## 📚 Referensi

### Buku:
- **Introduction to Algorithms** - Cormen, Leiserson, Rivest, Stein
- **Data Structures and Algorithms in JavaScript** - Michael McMillan
- **Data Structures and Algorithm Analysis in C++** - Mark Allen Weiss

### Online Resources:
- [GeeksforGeeks - Queue Data Structure](https://www.geeksforgeeks.org/queue-data-structure/)
- [VisuAlgo - Queue Visualization](https://visualgo.net/en/list)
- [Programiz - Queue Tutorial](https://www.programiz.com/dsa/queue)
- [MDN Web Docs - JavaScript Arrays](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array)

### Video:
- YouTube: Abdul Bari - Queue Data Structure
- YouTube: CS Dojo - Queue Implementation
- YouTube: mycodeschool - Queue Data Structure

---

## 👨‍🏫 Kontak

**Email:** [email protected]  
**Discord:** #struktur-data  
**GitHub:** github.com/username/queue-materials

---

## 📄 Lisensi

Materi ini dibuat untuk keperluan pembelajaran di mata kuliah Struktur Data.  
© 2025 - Universitas XYZ

---

## ✅ Checklist Pembelajaran

Pastikan Anda sudah memahami:

- [ ] Konsep FIFO pada Queue
- [ ] Perbedaan Queue dengan Stack
- [ ] Implementasi Queue dengan Array
- [ ] Implementasi Queue dengan Linked List
- [ ] Konsep dan implementasi Circular Queue
- [ ] Aplikasi Queue dalam dunia nyata
- [ ] Time complexity operasi Queue
- [ ] Kapan menggunakan Array vs Linked List
- [ ] Cara mengatasi wasted space dengan Circular Queue
- [ ] Implementasi BFS menggunakan Queue

---

**Selamat Belajar! 🎓**

Jika ada pertanyaan, jangan ragu untuk bertanya di Discord atau email.

**Good luck dengan tugas praktikum! 💪**
