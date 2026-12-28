"""Extract three preview frames per SRT cue from a local video."""

import argparse
import re
import shutil
import subprocess
from pathlib import Path

from PIL import Image, ImageDraw


def seconds(stamp):
    h, m, s, ms = map(int, re.split('[:,]', stamp))
    return h * 3600 + m * 60 + s + ms / 1000


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('video', type=Path)
    parser.add_argument('srt', type=Path)
    parser.add_argument('output', type=Path, help='New directory for preview sheets')
    args = parser.parse_args()
    if not args.video.is_file() or not args.srt.is_file():
        parser.error('Video and SRT must be local files')
    ffmpeg = shutil.which('ffmpeg')
    if not ffmpeg:
        try:
            from imageio_ffmpeg import get_ffmpeg_exe
        except ImportError:
            parser.error('Install FFmpeg or imageio-ffmpeg')
        ffmpeg = get_ffmpeg_exe()

    stamp = r'(\d{2}:[0-5]\d:[0-5]\d,\d{3})'
    cues = []
    for block in re.split(r'\n[ \t]*\n+', args.srt.read_text(encoding='utf-8-sig').strip()):
        match = re.match(r'(?:\d+\s+)?' + stamp + r'[ \t]+-->[ \t]+' + stamp, block.strip())
        if not match or seconds(match[2]) <= seconds(match[1]):
            parser.error(f'Invalid SRT cue {len(cues) + 1}')
        cues.append(match.groups())
    if args.output.exists():
        parser.error('Choose a new output directory to preserve existing previews')
    args.output.mkdir()
    width, height = 256, 456
    frame_size = width * height * 3
    for i, (start, end) in enumerate(cues):
        row = i % 4
        if row == 0:
            sheet = Image.new('RGB', (width * 3, (height + 24) * min(4, len(cues) - i)))
        duration = seconds(end) - seconds(start)
        filters = (f'fps={3 / duration},scale={width}:{height}:force_original_aspect_ratio=decrease,'
                   f'pad={width}:{height}:(ow-iw)/2:(oh-ih)/2,format=rgb24')
        raw = subprocess.check_output([
            ffmpeg, '-nostdin', '-v', 'error', '-protocol_whitelist', 'file',
            '-ss', str(seconds(start)), '-i', str(args.video.resolve()), '-an',
            '-vf', filters, '-frames:v', '3', '-f', 'rawvideo', 'pipe:1',
        ], timeout=60)
        if len(raw) != 3 * frame_size:
            parser.error(f'Incomplete video for cue {i + 1} ({start} - {end})')
        y = row * (height + 24)
        ImageDraw.Draw(sheet).text((6, y + 4), f'{i + 1}    {start} - {end}', fill='white')
        for col in range(3):
            pixels = raw[col * frame_size:(col + 1) * frame_size]
            sheet.paste(Image.frombytes('RGB', (width, height), pixels), (col * width, y + 24))
        if row == 3 or i + 1 == len(cues):
            sheet.save(args.output / f'review-{i // 4 + 1:03}.jpg', quality=92)
    print(f'{len(cues)} cues, {len(cues) * 3} frames, {(len(cues) + 3) // 4} sheets')


if __name__ == '__main__':
    main()
