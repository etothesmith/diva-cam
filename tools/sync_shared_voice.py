#!/usr/bin/env python3
"""Copy the narrator clips both princess apps share.

Princess Genesis and Princess Cam speak the same lines except the ones with a name in them, so clips made
for one work in the other. Usage: python3 tools/sync_shared_voice.py <folder of a princess-genesis checkout>
Only copies clips for lines this app speaks, then refreshes index.json from the files on disk."""
import json, os, shutil, sys

VOICE = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'assets', 'audio', 'voice')
src = os.path.join(sys.argv[1], 'assets', 'audio', 'voice')
want = {l['k'] for l in json.load(open(os.path.join(VOICE, 'lines.json')))['lines']}
new = 0
for k in sorted(want):
    a, b = os.path.join(src, k + '.mp3'), os.path.join(VOICE, k + '.mp3')
    if os.path.exists(a) and not os.path.exists(b):
        shutil.copyfile(a, b); new += 1
idx_path = os.path.join(VOICE, 'index.json')
idx = json.load(open(idx_path))
idx['keys'] = sorted(k for k in want if os.path.exists(os.path.join(VOICE, k + '.mp3')))
json.dump(idx, open(idx_path, 'w'))
print(f'{new} new shared clips, {len(idx["keys"])} of {len(want)} lines have a voice')
