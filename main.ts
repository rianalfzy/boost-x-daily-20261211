// Penyalin daftar postingan untuk entri Boost X.
// Tugas program ini hanya memindahkan POSTS.json ke folder keluaran grader.
import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const folderSumber = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const folderTujuan = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const berkasSumber = join(folderSumber, "POSTS.json");
const berkasTujuan = join(folderTujuan, "POSTS.json");

mkdirSync(folderTujuan, { recursive: true });
try {
  copyFileSync(berkasSumber, berkasTujuan);
} catch (galat) {
  const pesan = galat instanceof Error ? galat.message : String(galat);
  console.error(`Gagal menyalin POSTS.json dari ${folderSumber}: ${pesan}`);
  process.exit(1);
}
