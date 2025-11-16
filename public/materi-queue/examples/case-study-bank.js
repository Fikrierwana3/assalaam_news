/**
 * STUDI KASUS: SISTEM ANTRIAN BANK
 * Materi: Queue - Struktur Data
 * Tanggal: 01 Desember 2025
 */

// Import QueueLinkedList (dalam praktik nyata)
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

    display() {
        if (this.isEmpty()) {
            console.log("Queue kosong!");
            return;
        }
        let current = this.front;
        let str = "";
        while (current !== null) {
            str += current.data.number + " ";
            current = current.next;
        }
        console.log(str);
    }
}

// ============================================
// SISTEM ANTRIAN BANK
// ============================================

class BankQueueSystem {
    constructor() {
        this.queue = new QueueLinkedList();
        this.currentNumber = 1;
        this.servedCustomers = 0;
        this.startTime = new Date();
    }

    // Nasabah mengambil nomor antrian
    takeNumber(customerName) {
        const ticket = {
            number: this.currentNumber,
            name: customerName,
            time: new Date().toLocaleTimeString(),
            timestamp: Date.now()
        };
        
        this.queue.enqueue(ticket);
        
        console.log("\n" + "=".repeat(50));
        console.log("🎫 NOMOR ANTRIAN BARU");
        console.log("=".repeat(50));
        console.log(`📋 Nomor Antrian: ${this.currentNumber}`);
        console.log(`👤 Nama: ${customerName}`);
        console.log(`⏰ Waktu: ${ticket.time}`);
        console.log(`⏳ Estimasi tunggu: ${this.getEstimatedWaitTime()} menit`);
        console.log("=".repeat(50));
        
        this.currentNumber++;
        return ticket;
    }

    // Teller memanggil nasabah berikutnya
    callNext(tellerNumber) {
        if (this.queue.isEmpty()) {
            console.log(`\n❌ Teller ${tellerNumber}: Tidak ada antrian`);
            return null;
        }
        
        const customer = this.queue.dequeue();
        this.servedCustomers++;
        
        const waitTime = ((Date.now() - customer.timestamp) / 1000 / 60).toFixed(1);
        
        console.log("\n" + "=".repeat(50));
        console.log(`📢 TELLER ${tellerNumber} MEMANGGIL`);
        console.log("=".repeat(50));
        console.log(`📋 Nomor Antrian: ${customer.number}`);
        console.log(`👤 Nama: ${customer.name}`);
        console.log(`⏰ Waktu Ambil Nomor: ${customer.time}`);
        console.log(`⏳ Waktu Tunggu: ${waitTime} menit`);
        console.log("=".repeat(50));
        
        return customer;
    }

    // Cek nasabah berikutnya tanpa memanggil
    checkNext() {
        if (this.queue.isEmpty()) {
            console.log("\n✅ Tidak ada antrian");
            return null;
        }
        
        const next = this.queue.peek();
        console.log("\n" + "=".repeat(50));
        console.log("👀 NASABAH BERIKUTNYA");
        console.log("=".repeat(50));
        console.log(`📋 Nomor Antrian: ${next.number}`);
        console.log(`👤 Nama: ${next.name}`);
        console.log(`⏰ Waktu Ambil Nomor: ${next.time}`);
        console.log("=".repeat(50));
        
        return next;
    }

    // Estimasi waktu tunggu (asumsi 5 menit per nasabah)
    getEstimatedWaitTime() {
        const avgServiceTime = 5; // menit
        return this.queue.size() * avgServiceTime;
    }

    // Statistik antrian
    getStats() {
        const uptime = ((Date.now() - this.startTime.getTime()) / 1000 / 60).toFixed(1);
        
        console.log("\n" + "=".repeat(50));
        console.log("📊 STATISTIK ANTRIAN BANK");
        console.log("=".repeat(50));
        console.log(`👥 Nasabah menunggu: ${this.queue.size()}`);
        console.log(`✅ Nasabah terlayani: ${this.servedCustomers}`);
        console.log(`📝 Total nasabah: ${this.currentNumber - 1}`);
        console.log(`⏰ Waktu operasional: ${uptime} menit`);
        console.log(`📈 Rata-rata layanan: ${this.servedCustomers > 0 ? (uptime / this.servedCustomers).toFixed(1) : 0} menit/nasabah`);
        console.log("=".repeat(50));
    }

    // Tampilkan semua antrian
    displayQueue() {
        console.log("\n" + "=".repeat(50));
        console.log("📋 DAFTAR ANTRIAN");
        console.log("=".repeat(50));
        
        if (this.queue.isEmpty()) {
            console.log("✅ Tidak ada antrian");
        } else {
            let current = this.queue.front;
            let position = 1;
            
            while (current !== null) {
                const customer = current.data;
                const waitTime = ((Date.now() - customer.timestamp) / 1000 / 60).toFixed(1);
                console.log(`${position}. Nomor ${customer.number} - ${customer.name} (tunggu: ${waitTime} menit)`);
                current = current.next;
                position++;
            }
        }
        
        console.log("=".repeat(50));
    }
}

// ============================================
// DEMO & TESTING
// ============================================

console.log("\n");
console.log("█".repeat(60));
console.log("█" + " ".repeat(58) + "█");
console.log("█" + "  🏦 SISTEM ANTRIAN BANK - DEMO  ".padEnd(58) + "█");
console.log("█" + " ".repeat(58) + "█");
console.log("█".repeat(60));

const bank = new BankQueueSystem();

console.log("\n📍 SKENARIO: Pagi hari di Bank XYZ");
console.log("   Bank buka pukul 08:00, ada 3 teller siap melayani\n");

// Simulasi nasabah datang
console.log("⏰ 08:00 - Nasabah mulai berdatangan...");
bank.takeNumber("Budi Santoso");
bank.takeNumber("Ani Wijaya");
bank.takeNumber("Citra Dewi");
bank.takeNumber("Doni Pratama");
bank.takeNumber("Eka Putri");

// Tampilkan antrian
bank.displayQueue();

// Teller mulai melayani
console.log("\n⏰ 08:05 - Teller mulai melayani...");
bank.callNext(1);  // Teller 1 panggil Budi
bank.callNext(2);  // Teller 2 panggil Ani
bank.callNext(3);  // Teller 3 panggil Citra

// Tampilkan antrian sisa
bank.displayQueue();

// Cek siapa berikutnya
bank.checkNext();

// Nasabah baru datang
console.log("\n⏰ 08:10 - Nasabah baru datang...");
bank.takeNumber("Fajar Ramadhan");
bank.takeNumber("Gita Savitri");

bank.displayQueue();

// Teller selesai melayani dan panggil berikutnya
console.log("\n⏰ 08:15 - Teller selesai melayani...");
bank.callNext(1);  // Teller 1 panggil Doni
bank.callNext(2);  // Teller 2 panggil Eka
bank.callNext(3);  // Teller 3 panggil Fajar

bank.displayQueue();

// Statistik
bank.getStats();

// Selesaikan semua antrian
console.log("\n⏰ 08:20 - Menyelesaikan antrian terakhir...");
bank.callNext(1);  // Teller 1 panggil Gita

bank.displayQueue();

// Coba panggil lagi (tidak ada antrian)
bank.callNext(2);

// Statistik final
bank.getStats();

console.log("\n" + "█".repeat(60));
console.log("█" + " ".repeat(58) + "█");
console.log("█" + "  ✅ DEMO SELESAI  ".padEnd(58) + "█");
console.log("█" + " ".repeat(58) + "█");
console.log("█".repeat(60));

console.log("\n💡 PEMBELAJARAN:");
console.log("   1. Queue FIFO - Nasabah pertama dilayani pertama");
console.log("   2. Enqueue saat nasabah ambil nomor");
console.log("   3. Dequeue saat teller panggil nasabah");
console.log("   4. Peek untuk cek nasabah berikutnya");
console.log("   5. Tracking waktu tunggu dan statistik");

// Export untuk digunakan di file lain
if (typeof module !== 'undefined' && module.exports) {
    module.exports = BankQueueSystem;
}
