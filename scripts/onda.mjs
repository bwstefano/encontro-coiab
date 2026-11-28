import { execFileSync } from 'node:child_process';

const file = process.argv[2];
if (!file) throw new Error('Informe o arquivo de áudio para gerar a onda.');

// Preparação editorial. O site recebe apenas os valores, sem decodificar o áudio.
const pcm = execFileSync('ffmpeg', [
  '-v', 'error', '-i', file, '-map', '0:a:0', '-ac', '1', '-ar', '8000',
  '-f', 's16le', 'pipe:1',
], { maxBuffer: 16 * 1024 * 1024 });
const samples = pcm.length / 2;
if (!samples) throw new Error('O arquivo não contém amostras de áudio.');
const count = Math.min(72, samples);
const levels = Array.from({ length: count }, (_, index) => {
  const start = Math.floor(index * samples / count);
  const end = Math.floor((index + 1) * samples / count);
  let energy = 0;
  for (let i = start; i < end; i++) energy += pcm.readInt16LE(i * 2) ** 2;
  return Math.sqrt(energy / (end - start));
});
const peak = Math.max(...levels);
const heights = levels.map(level => {
  if (!level || !peak) return 0;
  const decibels = 20 * Math.log10(level / peak);
  return Math.round(100 * Math.max(0, 1 + decibels / 48));
});
console.log(JSON.stringify(heights));
