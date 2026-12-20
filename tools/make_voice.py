"""Spelar in alla Bippos repliker med Piper (rösten sv_SE-alma-medium).
Användning: python3 make_voice.py phrases.json röstmodell.onnx utmapp
Skriver utmapp/<hash>.mp3 och utmapp/manifest.json (text -> filnamn)."""
import sys, json, hashlib, wave, subprocess, os, tempfile
import warnings; warnings.filterwarnings('ignore')
from piper import PiperVoice, SynthesisConfig

phrases, model, out = sys.argv[1], sys.argv[2], sys.argv[3]
os.makedirs(out, exist_ok=True)
voice = PiperVoice.load(model)
cfg = SynthesisConfig(length_scale=1.1, noise_scale=0.6, noise_w_scale=0.8)
man = {}
trim = ("silenceremove=start_periods=1:start_threshold=-45dB,areverse,"
        "silenceremove=start_periods=1:start_threshold=-45dB,areverse,apad=pad_dur=0.05")
for t in json.load(open(phrases, encoding='utf-8')):
    name = hashlib.sha1(t.encode()).hexdigest()[:12] + '.mp3'
    man[t] = name
    dst = os.path.join(out, name)
    if os.path.exists(dst):
        continue
    with tempfile.NamedTemporaryFile(suffix='.wav') as tmp:
        with wave.open(tmp.name, 'wb') as w:
            voice.synthesize_wav(t, w, syn_config=cfg)
        subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', tmp.name, '-af', trim,
                        '-ac', '1', '-ar', '22050', '-b:a', '32k', dst], check=True)
json.dump(man, open(os.path.join(out, 'manifest.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
print(len(man), 'repliker')
