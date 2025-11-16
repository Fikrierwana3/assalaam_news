/**
 * STUDI KASUS: PRINT QUEUE SYSTEM
 * Materi: Queue - Struktur Data
 * Tanggal: 01 Desember 2025
 */

// Import QueueLinkedList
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

    isEmpty() {
        return this.front === null;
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
        if (this.front === null) {
            this.rear = null;
        }
        this.length--;
        return data;
    }

    peek() {
        if (this.isEmpty()) return null;
        return this.front.data;
    }

    size() {
        return this.length;
    }
}

// ============================================
// PRINT QUEUE SYSTEM
// ============================================

class PrintQueueSystem {
    constructor(pagesPerMinute = 10) {
        this.queue = new QueueLinkedList();
        this.pagesPerMinute = pagesPerMinute;
        this.totalPrinted = 0;
        this.totalDocuments = 0;
        this.isPrinting = false;
    }

    // Tambah dokumen ke queue
    addDocument(docName, pages, owner) {
        const document = {
            id: Date.now() + Math.random(),
            name: docName,
            pages: pages,
            owner: owner,
            addedTime: new Date().toLocaleTimeString(),
            timestamp: Date.now()
        };
        
        this.queue.enqueue(document);
        this.totalDocuments++;
        
        console.log("\n" + "=".repeat(60));
        console.log("📄 DOKUMEN DITAMBAHKAN KE PRINT QUEUE");
        console.log("=".repeat(60));
        console.log(`📋 Nama Dokumen: ${docName}`);
        console.log(`📄 Jumlah Halaman: ${pages}`);
        console.log(`👤 Owner: ${owner}`);
        console.log(`⏰ Waktu: ${document.addedTime}`);
        console.log(`🔢 Posisi di queue: ${this.queue.size()}`);
        
        this.showEstimatedWaitTime();
        console.log("=".repeat(60));
        
        return document;
    }

    // Cetak dokumen berikutnya
    printNext() {
        if (this.queue.isEmpty()) {
            console.log("\n✅ Print queue kosong - Tidak ada dokumen untuk dicetak");
            return null;
        }
        
        const doc = this.queue.dequeue();
        const printTime = doc.pages / this.pagesPerMinute;
        const waitTime = ((Date.now() - doc.timestamp) / 1000 / 60).toFixed(1);
        
        console.log("\n" + "=".repeat(60));
        console.log("🖨️  PRINTING...");
        console.log("=".repeat(60));
        console.log(`📋 Dokumen: ${doc.name}`);
        console.log(`👤 Owner: ${doc.owner}`);
        console.log(`📄 Halaman: ${doc.pages}`);
        console.log(`⏱️  Estimasi waktu cetak: ${printTime.toFixed(1)} menit`);
        console.log(`⏳ Waktu tunggu di queue: ${waitTime} menit`);
        
        // Simulasi progress bar
        this.showProgressBar(doc.pages);
        
        this.totalPrinted += doc.pages;
        
        console.log("✅ SELESAI DICETAK!");
        console.log("=".repeat(60));
        
        return doc;
    }

    // Simulasi progress bar
    showProgressBar(pages) {
        const barLength = 40;
        const step = pages / barLength;
        
        console.log("\n📊 Progress:");
        let progress = "";
        for (let i = 0; i < barLength; i++) {
            progress += "█";
        }
        console.log(`[${progress}] 100%`);
    }

    // Estimasi waktu tunggu
    showEstimatedWaitTime() {
        if (this.queue.isEmpty()) {
            console.log("⏱️  Estimasi tunggu: 0 menit (akan langsung dicetak)");
            return;
        }
        
        let totalPages = 0;
        let current = this.queue.front;
        
        while (current !== null) {
            totalPages += current.data.pages;
            current = current.next;
        }
        
        const waitTime = totalPages / this.pagesPerMinute;
        console.log(`⏱️  Estimasi tunggu: ${waitTime.toFixed(1)} menit`);
    }

    // Tampilkan queue
    displayQueue() {
        if (this.queue.isEmpty()) {
            console.log("\n📋 Print queue kosong");
            return;
        }
        
        console.log("\n" + "=".repeat(60));
        console.log("📋 PRINT QUEUE");
        console.log("=".repeat(60));
        console.log("No. | Dokumen                    | Hal | Owner");
        console.log("-".repeat(60));
        
        let current = this.queue.front;
        let position = 1;
        
        while (current !== null) {
            const doc = current.data;
            const docName = doc.name.padEnd(26).substring(0, 26);
            const pages = String(doc.pages).padStart(3);
            console.log(`${String(position).padStart(2)}. | ${docName} | ${pages} | ${doc.owner}`);
            current = current.next;
            position++;
        }
        
        console.log("=".repeat(60));
        console.log(`Total dokumen di queue: ${this.queue.size()}`);
        
        this.showEstimatedWaitTime();
    }

    // Statistik
    getStats() {
        const avgPagesPerDoc = this.totalDocuments > 0 
            ? (this.totalPrinted / this.totalDocuments).toFixed(1) 
            : 0;
        
        console.log("\n" + "=".repeat(60));
        console.log("📊 PRINT STATISTICS");
        console.log("=".repeat(60));
        console.log(`📄 Dokumen di queue: ${this.queue.size()}`);
        console.log(`✅ Dokumen tercetak: ${this.totalDocuments - this.queue.size()}`);
        console.log(`📝 Total dokumen: ${this.totalDocuments}`);
        console.log(`📄 Total halaman tercetak: ${this.totalPrinted}`);
        console.log(`📊 Rata-rata halaman/dokumen: ${avgPagesPerDoc}`);
        console.log(`⚡ Kecepatan printer: ${this.pagesPerMinute} halaman/menit`);
        console.log("=".repeat(60));
    }

    // Cancel dokumen (bonus feature)
    cancelDocument(docId) {
        // Implementasi sederhana: rebuild queue tanpa dokumen yang di-cancel
        const tempQueue = new QueueLinkedList();
        let found = false;
        
        while (!this.queue.isEmpty()) {
            const doc = this.queue.dequeue();
            if (doc.id === docId) {
                found = true;
                console.log(`\n❌ Dokumen "${doc.name}" dibatalkan`);
            } else {
                tempQueue.enqueue(doc);
            }
        }
        
        this.queue = tempQueue;
        
        if (!found) {
            console.log("\n❌ Dokumen tidak ditemukan di queue");
        }
        
        return found;
    }
}

// ============================================
// DEMO & TESTING
// ============================================

console.log("\n");
console.log("█".repeat(60));
console.log("█" + " ".repeat(58) + "█");
console.log("█" + "  🖨️  PRINT QUEUE SYSTEM - DEMO  ".padEnd(58) + "█");
console.log("█" + " ".repeat(58) + "█");
console.log("█".repeat(60));

const printer = new PrintQueueSystem(10); // 10 pages per minute

console.log("\n📍 SKENARIO: Kantor dengan 1 printer bersama");
console.log("   Kecepatan printer: 10 halaman/menit\n");

// Beberapa karyawan mengirim dokumen
console.log("⏰ 09:00 - Karyawan mulai mengirim dokumen...");
printer.addDocument("Laporan Keuangan Q3.pdf", 25, "Budi (Finance)");
printer.addDocument("Proposal Project.docx", 15, "Ani (Marketing)");
printer.addDocument("Skripsi Bab 1-5.pdf", 100, "Citra (Mahasiswa)");
printer.addDocument("Resume.pdf", 2, "Doni (HR)");

// Tampilkan queue
printer.displayQueue();

// Mulai mencetak
console.log("\n⏰ 09:05 - Printer mulai bekerja...");
printer.printNext();  // Cetak Laporan Keuangan

printer.displayQueue();

console.log("\n⏰ 09:08 - Dokumen pertama selesai, lanjut berikutnya...");
printer.printNext();  // Cetak Proposal Project

printer.displayQueue();

// Dokumen baru masuk
console.log("\n⏰ 09:10 - Dokumen baru masuk...");
printer.addDocument("Invoice #12345.pdf", 5, "Eka (Accounting)");
printer.addDocument("Meeting Notes.docx", 3, "Fajar (Manager)");

printer.displayQueue();

// Lanjut mencetak
console.log("\n⏰ 09:12 - Lanjut mencetak...");
printer.printNext();  // Cetak Skripsi (100 halaman!)

printer.displayQueue();

// Statistik sementara
printer.getStats();

// Selesaikan semua
console.log("\n⏰ 09:25 - Menyelesaikan semua dokumen...");
while (!printer.queue.isEmpty()) {
    printer.printNext();
}

// Statistik final
printer.getStats();

console.log("\n" + "█".repeat(60));
console.log("█" + " ".repeat(58) + "█");
console.log("█" + "  ✅ DEMO SELESAI  ".padEnd(58) + "█");
console.log("█" + " ".repeat(58) + "█");
console.log("█".repeat(60));

console.log("\n💡 PEMBELAJARAN:");
console.log("   1. Print Queue menggunakan FIFO");
console.log("   2. Dokumen dicetak sesuai urutan masuk");
console.log("   3. Estimasi waktu berdasarkan jumlah halaman");
console.log("   4. Tracking statistik printing");
console.log("   5. Real-world application dari Queue!");

// Export untuk digunakan di file lain
if (typeof module !== 'undefined' && module.exports) {
    module.exports = PrintQueueSystem;
}
