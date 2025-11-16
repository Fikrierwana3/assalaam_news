/**
 * IMPLEMENTASI QUEUE DENGAN ARRAY
 * Materi: Queue - Struktur Data
 * Tanggal: 01 Desember 2025
 */

class QueueArray {
    constructor(size) {
        this.items = new Array(size);
        this.front = -1;
        this.rear = -1;
        this.size = size;
    }

    // Cek apakah queue kosong
    isEmpty() {
        return this.front === -1;
    }

    // Cek apakah queue penuh
    isFull() {
        return this.rear === this.size - 1;
    }

    // Enqueue: Tambah elemen ke rear
    enqueue(element) {
        if (this.isFull()) {
            console.log("❌ Queue Overflow! Queue sudah penuh.");
            return false;
        }
        
        if (this.front === -1) {
            this.front = 0;
        }
        
        this.rear++;
        this.items[this.rear] = element;
        console.log(`✅ ${element} ditambahkan ke queue`);
        return true;
    }

    // Dequeue: Hapus elemen dari front
    dequeue() {
        if (this.isEmpty()) {
            console.log("❌ Queue Underflow! Queue kosong.");
            return null;
        }
        
        const element = this.items[this.front];
        
        // Jika hanya ada 1 elemen
        if (this.front === this.rear) {
            this.front = -1;
            this.rear = -1;
        } else {
            this.front++;
        }
        
        console.log(`🗑️ ${element} dihapus dari queue`);
        return element;
    }

    // Peek: Lihat elemen di front
    peek() {
        if (this.isEmpty()) {
            console.log("❌ Queue kosong!");
            return null;
        }
        return this.items[this.front];
    }

    // Display: Tampilkan semua elemen
    display() {
        if (this.isEmpty()) {
            console.log("📋 Queue kosong!");
            return;
        }
        
        let str = "📋 Queue: [";
        for (let i = this.front; i <= this.rear; i++) {
            str += this.items[i];
            if (i < this.rear) str += ", ";
        }
        str += "]";
        console.log(str);
        console.log(`   Front: ${this.front}, Rear: ${this.rear}`);
    }

    // Size: Dapatkan jumlah elemen
    getSize() {
        if (this.isEmpty()) return 0;
        return this.rear - this.front + 1;
    }
}

// ============================================
// DEMO & TESTING
// ============================================

console.log("=".repeat(50));
console.log("🎓 DEMO: QUEUE DENGAN ARRAY");
console.log("=".repeat(50));

// Membuat queue dengan kapasitas 5
const queue = new QueueArray(5);

console.log("\n1️⃣ Enqueue beberapa elemen:");
queue.enqueue(10);
queue.enqueue(20);
queue.enqueue(30);
queue.enqueue(40);

console.log("\n2️⃣ Display queue:");
queue.display();

console.log("\n3️⃣ Peek elemen depan:");
console.log(`👀 Front element: ${queue.peek()}`);

console.log("\n4️⃣ Dequeue 2 elemen:");
queue.dequeue();
queue.dequeue();

console.log("\n5️⃣ Display queue setelah dequeue:");
queue.display();

console.log("\n6️⃣ Enqueue lagi:");
queue.enqueue(50);
queue.enqueue(60);

console.log("\n7️⃣ Display queue:");
queue.display();

console.log("\n8️⃣ Coba enqueue saat penuh:");
queue.enqueue(70); // Masih bisa
queue.enqueue(80); // Ini akan gagal karena penuh

console.log("\n9️⃣ Display final:");
queue.display();
console.log(`📊 Size: ${queue.getSize()}`);

console.log("\n" + "=".repeat(50));
console.log("✅ DEMO SELESAI");
console.log("=".repeat(50));

// Export untuk digunakan di file lain
if (typeof module !== 'undefined' && module.exports) {
    module.exports = QueueArray;
}
