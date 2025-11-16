/**
 * IMPLEMENTASI CIRCULAR QUEUE
 * Materi: Queue - Struktur Data
 * Tanggal: 01 Desember 2025
 */

class CircularQueue {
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
        return (this.rear + 1) % this.size === this.front;
    }

    // Enqueue dengan circular logic
    enqueue(element) {
        if (this.isFull()) {
            console.log("❌ Queue Overflow! Queue sudah penuh.");
            return false;
        }
        
        if (this.isEmpty()) {
            this.front = 0;
            this.rear = 0;
        } else {
            this.rear = (this.rear + 1) % this.size;  // Circular!
        }
        
        this.items[this.rear] = element;
        console.log(`✅ ${element} ditambahkan ke queue (rear: ${this.rear})`);
        return true;
    }

    // Dequeue dengan circular logic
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
            this.front = (this.front + 1) % this.size;  // Circular!
        }
        
        console.log(`🗑️ ${element} dihapus dari queue (front: ${this.front})`);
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
            console.log("📋 Circular Queue kosong!");
            return;
        }
        
        let str = "📋 Circular Queue: [";
        let i = this.front;
        
        while (true) {
            str += this.items[i];
            if (i === this.rear) break;
            str += ", ";
            i = (i + 1) % this.size;  // Circular iteration!
        }
        
        str += "]";
        console.log(str);
        console.log(`   Front: ${this.front}, Rear: ${this.rear}`);
    }

    // Display dengan visualisasi array
    displayArray() {
        console.log("\n📊 Visualisasi Array:");
        let arrayStr = "[";
        let indexStr = " ";
        let pointerStr = " ";
        
        for (let i = 0; i < this.size; i++) {
            // Array values
            if (this.items[i] !== undefined) {
                arrayStr += String(this.items[i]).padStart(3);
            } else {
                arrayStr += "  -";
            }
            
            // Index
            indexStr += String(i).padStart(3);
            
            // Pointers
            let pointer = "   ";
            if (i === this.front && i === this.rear) {
                pointer = " F/R";
            } else if (i === this.front) {
                pointer = "  F";
            } else if (i === this.rear) {
                pointer = "  R";
            }
            pointerStr += pointer;
            
            if (i < this.size - 1) {
                arrayStr += " ";
                indexStr += " ";
            }
        }
        
        arrayStr += "]";
        
        console.log(arrayStr);
        console.log(indexStr);
        console.log(pointerStr);
        console.log("F = Front, R = Rear");
    }

    // Size: Dapatkan jumlah elemen
    getSize() {
        if (this.isEmpty()) return 0;
        
        if (this.rear >= this.front) {
            return this.rear - this.front + 1;
        } else {
            return this.size - this.front + this.rear + 1;
        }
    }
}

// ============================================
// DEMO & TESTING
// ============================================

console.log("=".repeat(60));
console.log("🎓 DEMO: CIRCULAR QUEUE");
console.log("=".repeat(60));

// Membuat circular queue dengan kapasitas 5
const cQueue = new CircularQueue(5);

console.log("\n1️⃣ Enqueue 5 elemen (penuh):");
cQueue.enqueue(10);
cQueue.enqueue(20);
cQueue.enqueue(30);
cQueue.enqueue(40);
cQueue.enqueue(50);

console.log("\n2️⃣ Display queue:");
cQueue.display();
cQueue.displayArray();

console.log("\n3️⃣ Coba enqueue saat penuh:");
cQueue.enqueue(60); // Akan gagal

console.log("\n4️⃣ Dequeue 2 elemen:");
cQueue.dequeue();
cQueue.dequeue();

console.log("\n5️⃣ Display queue setelah dequeue:");
cQueue.display();
cQueue.displayArray();

console.log("\n6️⃣ Enqueue 2 elemen lagi (memanfaatkan space di depan!):");
cQueue.enqueue(60);
cQueue.enqueue(70);

console.log("\n7️⃣ Display queue (perhatikan rear melingkar!):");
cQueue.display();
cQueue.displayArray();

console.log("\n8️⃣ Dequeue 1 elemen:");
cQueue.dequeue();

console.log("\n9️⃣ Display queue:");
cQueue.display();
cQueue.displayArray();

console.log("\n🔟 Enqueue 1 elemen lagi:");
cQueue.enqueue(80);

console.log("\n1️⃣1️⃣ Display final:");
cQueue.display();
cQueue.displayArray();
console.log(`📊 Size: ${cQueue.getSize()}`);

console.log("\n" + "=".repeat(60));
console.log("✅ DEMO SELESAI");
console.log("=".repeat(60));

console.log("\n💡 PERHATIKAN:");
console.log("   - Rear melingkar dari index 4 ke 0 dan 1");
console.log("   - Space yang kosong di depan bisa digunakan kembali");
console.log("   - Tidak ada wasted space seperti queue biasa!");

// Export untuk digunakan di file lain
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CircularQueue;
}
