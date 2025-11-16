/**
 * IMPLEMENTASI QUEUE DENGAN LINKED LIST
 * Materi: Queue - Struktur Data
 * Tanggal: 01 Desember 2025
 */

// Class untuk Node
class Node {
    constructor(data) {
        this.data = data;    // Data yang disimpan
        this.next = null;    // Pointer ke node berikutnya
    }
}

class QueueLinkedList {
    constructor() {
        this.front = null;  // Pointer ke node depan
        this.rear = null;   // Pointer ke node belakang
        this.length = 0;    // Jumlah elemen
    }

    // Cek apakah queue kosong
    isEmpty() {
        return this.front === null;
    }

    // Enqueue: Tambah elemen ke rear
    enqueue(data) {
        const newNode = new Node(data);
        
        // Jika queue kosong
        if (this.isEmpty()) {
            this.front = newNode;
            this.rear = newNode;
        } else {
            this.rear.next = newNode;
            this.rear = newNode;
        }
        
        this.length++;
        console.log(`✅ ${data} ditambahkan ke queue`);
    }

    // Dequeue: Hapus elemen dari front
    dequeue() {
        if (this.isEmpty()) {
            console.log("❌ Queue Underflow! Queue kosong.");
            return null;
        }
        
        const data = this.front.data;
        this.front = this.front.next;
        
        // Jika queue menjadi kosong
        if (this.front === null) {
            this.rear = null;
        }
        
        this.length--;
        console.log(`🗑️ ${data} dihapus dari queue`);
        return data;
    }

    // Peek: Lihat elemen di front
    peek() {
        if (this.isEmpty()) {
            console.log("❌ Queue kosong!");
            return null;
        }
        return this.front.data;
    }

    // Display: Tampilkan semua elemen
    display() {
        if (this.isEmpty()) {
            console.log("📋 Queue kosong!");
            return;
        }
        
        let current = this.front;
        let str = "📋 Queue: ";
        while (current !== null) {
            str += current.data;
            if (current.next !== null) {
                str += " → ";
            }
            current = current.next;
        }
        str += " → NULL";
        console.log(str);
    }

    // Size: Dapatkan jumlah elemen
    size() {
        return this.length;
    }

    // Clear: Kosongkan queue
    clear() {
        this.front = null;
        this.rear = null;
        this.length = 0;
        console.log("🗑️ Queue dikosongkan");
    }

    // ToArray: Konversi ke array
    toArray() {
        const arr = [];
        let current = this.front;
        while (current !== null) {
            arr.push(current.data);
            current = current.next;
        }
        return arr;
    }
}

// ============================================
// DEMO & TESTING
// ============================================

console.log("=".repeat(50));
console.log("🎓 DEMO: QUEUE DENGAN LINKED LIST");
console.log("=".repeat(50));

// Membuat queue
const queue = new QueueLinkedList();

console.log("\n1️⃣ Enqueue beberapa elemen:");
queue.enqueue(10);
queue.enqueue(20);
queue.enqueue(30);
queue.enqueue(40);

console.log("\n2️⃣ Display queue:");
queue.display();
console.log(`📊 Size: ${queue.size()}`);

console.log("\n3️⃣ Peek elemen depan:");
console.log(`👀 Front element: ${queue.peek()}`);

console.log("\n4️⃣ Dequeue 2 elemen:");
queue.dequeue();
queue.dequeue();

console.log("\n5️⃣ Display queue setelah dequeue:");
queue.display();
console.log(`📊 Size: ${queue.size()}`);

console.log("\n6️⃣ Enqueue lagi (tidak ada batasan!):");
queue.enqueue(50);
queue.enqueue(60);
queue.enqueue(70);
queue.enqueue(80);
queue.enqueue(90);

console.log("\n7️⃣ Display queue:");
queue.display();
console.log(`📊 Size: ${queue.size()}`);

console.log("\n8️⃣ Convert to array:");
console.log("📦 Array:", queue.toArray());

console.log("\n9️⃣ Dequeue semua elemen:");
while (!queue.isEmpty()) {
    queue.dequeue();
}

console.log("\n🔟 Display queue setelah dequeue semua:");
queue.display();

console.log("\n" + "=".repeat(50));
console.log("✅ DEMO SELESAI");
console.log("=".repeat(50));

// Export untuk digunakan di file lain
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { Node, QueueLinkedList };
}
