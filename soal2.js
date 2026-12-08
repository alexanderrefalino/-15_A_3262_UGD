const NPM = "3262";
const KELAS = "A";

class ServerTimeoutError3262 extends Error {
  constructor(message) {
    super(message);
    this.name = "ServerTimeoutError";
  }
}

function kirimNilaiKePusat3262(npm, kelas, dataNilai, statusServer) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (statusServer === "OK") {
        resolve({ pesan: "Sinkronisasi nilai sukses", mahasiswa: npm, kelas: kelas, data: dataNilai });
      } else if (statusServer === "TIMEOUT") {
        reject(new ServerTimeoutError3262("Server pusat tidak merespons (Timeout)!"));
      } else {
        reject(new Error("Koneksi database pusat terputus!"));
      }
    }, 500);
  });
}

async function eksekusiSinkronisasi3262(npm, kelas, dataNilai, statusServer) {
  try {
    const hasil = await kirimNilaiKePusat3262(npm, kelas, dataNilai, statusServer);
    console.log(`[Kelas ${kelas} - ${npm}] ` + JSON.stringify(hasil));
  } catch (error) {
    if (error instanceof ServerTimeoutError3262) {
      console.log(`[Kelas ${kelas} - ${npm}] [PERINGATAN LOKAL] ` + error.message + " (Silakan coba lagi nanti)");
    } else {
      console.log(`[Kelas ${kelas} - ${npm}] [CRITICAL LOG] Error diteruskan ke Global Handler...`);
      throw error;
    }
  } finally {
    console.log(`[Kelas ${kelas} - ${npm}] [FINALLY] Menutup sesi koneksi database & membersihkan cache...`);
  }
}

async function main3262() {
  await eksekusiSinkronisasi3262(NPM, KELAS, { matkul: "PBO", nilai: "A" }, "TIMEOUT");

  try {
    await eksekusiSinkronisasi3262(NPM, KELAS, { matkul: "PBO", nilai: "A" }, "DB_DOWN");
  } catch (err) {
    console.log(`[Kelas ${KELAS} - ${NPM}] [GLOBAL HANDLER] Menangkap fatal error: ` + err.message);
  }

  await eksekusiSinkronisasi3262(NPM, KELAS, { matkul: "PBO", nilai: "A" }, "OK");
}

main3262();