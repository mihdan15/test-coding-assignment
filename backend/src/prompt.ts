export interface PromptOptions {
  judul: string;
  tone?: "adventure" | "mystery" | "comedy" | "fantasy" | string;
  targetWords?: number;
}


export function Prompt({
  judul,
  tone = "neutral",
  targetWords = 1000,
}: PromptOptions): string {
  const systemPrompt = `
Kamu adalah asisten penulis profesional yang menghasilkan teks dalam Bahasa Indonesia.
Tulis cerita dengan paragraf yang mengalir alami, struktur rapi, dan nada sesuai instruksi (${tone}).
Hindari:
- Daftar bullet
- Data atau angka spekulatif
- Penggunaan tanda hubung "-"
- Penekanan seperti **tebal** atau *miring*
Awal paragraf jangan dimulai dengan kata hubung (misalnya "dan", "tetapi", "namun").
Tulis gaya bahasa alami seperti penulis manusia. Panjang target sekitar ${targetWords} kata.
`;

  const userPrompt = `
Topik cerita: "${judul}"
Nada: ${tone}
`;

  return `${systemPrompt.trim()}\n\n${userPrompt.trim()}`;
}
