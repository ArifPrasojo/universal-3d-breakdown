import {execFileSync} from 'node:child_process';
import {mkdirSync, readFileSync, statSync, writeFileSync} from 'node:fs';
import {createRequire} from 'node:module';
import {join, resolve} from 'node:path';

const [video, srt, output] = process.argv.slice(2);
if (!output || !statSync(video).isFile() || !statSync(srt).isFile()) {
  throw new Error('Usage: node review_frames.mjs video.mp4 captions.srt new-folder');
}
const require = createRequire(resolve('package.json'));
const cli = require.resolve('@remotion/cli/package.json');
const {RenderInternals} = createRequire(cli)('@remotion/renderer');
const ffmpeg = RenderInternals.getExecutablePath({type: 'ffmpeg', binariesDirectory: null, indent: false, logLevel: 'error'});
const seconds = (stamp) => {
  const [h, m, s, ms] = stamp.split(/[:,]/).map(Number);
  return h * 3600 + m * 60 + s + ms / 1000;
};
const stamp = '(\\d{2}:[0-5]\\d:[0-5]\\d,\\d{3})';
const timing = new RegExp(`^(?:\\d+\\s+)?${stamp}\\s+-->\\s+${stamp}(?=\\s|$)`);
const cues = readFileSync(srt, 'utf8').trim().split(/\r?\n[ \t]*\r?\n+/).map((block, i) => {
  const match = timing.exec(block.trim());
  if (!match || seconds(match[2]) <= seconds(match[1])) throw new Error(`Invalid cue ${i + 1}`);
  return match.slice(1);
});

mkdirSync(output);
let html = '<!doctype html><meta charset="utf-8"><title>Review</title><style>img{width:32%;max-width:360px}</style>';
for (const [i, [start, end]] of cues.entries()) {
  html += `<h3>${i + 1}. ${start} - ${end}</h3>`;
  for (const [j, fraction] of [1 / 6, 1 / 2, 5 / 6].entries()) {
    const time = (seconds(start) + (seconds(end) - seconds(start)) * fraction).toFixed(3);
    const name = `${String(i + 1).padStart(3, '0')}-${j + 1}.jpg`;
    const file = join(resolve(output), name);
    execFileSync(ffmpeg, ['-nostdin', '-v', 'error', '-protocol_whitelist', 'file',
      '-ss', time, '-i', resolve(video), '-frames:v', '1', '-vf', 'scale=360:-2', '-q:v', '3', file],
      {timeout: 60000, stdio: 'inherit'});
    if (!statSync(file, {throwIfNoEntry: false})?.size) throw new Error(`Missing frame at ${time}s`);
    html += `<img src="${name}" alt="${time}s">`;
  }
}
writeFileSync(join(output, 'index.html'), html);
console.log(`${cues.length} cues, ${cues.length * 3} frames: ${join(output, 'index.html')}`);
