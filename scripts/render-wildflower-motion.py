"""Render seamless breathing loops from original project artwork (ffmpeg required)."""
import math, os, subprocess
from pathlib import Path
root=Path(__file__).resolve().parent.parent
ff=os.environ.get('FFMPEG_BIN','ffmpeg')
for source, target, height in [(1,'wildflower-fashion-loop',600),(7,'wildflower-fabric-loop',414)]:
    # A complete cosine cycle returns to its starting scale without a hard cut.
    vf=f"scale=2560:-2,zoompan=z='1.01-0.01*cos(2*PI*on/240)':x='iw/2-iw/zoom/2':y='ih/2-ih/zoom/2':d=240:s=1280x{height}:fps=30,format=yuv420p"
    subprocess.run([ff,'-y','-i',str(root/f'public/assets/work-wildflower-{source}.webp'),'-vf',vf,'-frames:v','240','-c:v','libx264','-preset','medium','-crf','20','-movflags','+faststart','-an',str(root/f'public/assets/{target}.mp4')],check=True,stdout=subprocess.DEVNULL,stderr=subprocess.PIPE)
