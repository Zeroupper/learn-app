"""Builds the grammar lessons and speaking sentences of a course in
mobile/src/courses/ from grammar_{a1,a2,b1}.txt and speaking.txt in a folder
next to this file.

    python3 tool/build_lessons.py es spanish

## id | title | subtitle        a lesson
# heading                       a section, then its text
- target = english               an example
? question | right | wrong | [wrong] | why
"""
import json
import random
import sys
from pathlib import Path

folder, course = sys.argv[1:]
ROOT = Path(__file__).parent
HERE = ROOT / folder
OUT = ROOT.parent / 'mobile/src/courses' / course / 'grammar'
OUT.mkdir(parents=True, exist_ok=True)

for old in OUT.glob('*.json'):
    old.unlink()
count = 0
for level in ('a1', 'a2', 'b1'):
    for block in (HERE / f'grammar_{level}.txt').read_text().split('## ')[1:]:
        head, *lines = block.strip().split('\n')
        id, title, subtitle = head.split(' | ')
        sections, exercises = [], []
        for line in lines:
            kind, _, text = line.partition(' ')
            if kind == '#':
                sections.append({'heading': text, 'body': '', 'examples': []})
            elif kind == '-':
                target, known = text.split(' = ')
                sections[-1]['examples'].append(
                    {'target': target, 'known': known})
            elif kind == '?':
                prompt, *options, why = text.split(' | ')
                assert 2 <= len(options) == len(set(options)), line
                assert '___' in prompt, line
                right = options[0]
                random.Random(prompt).shuffle(options)
                exercises.append({
                    'prompt': prompt, 'options': options,
                    'correct_index': options.index(right), 'explanation': why})
            elif line:
                section = sections[-1]
                section['body'] = f"{section['body']}\n{line}".strip()
        lesson = {'id': id, 'title': title, 'subtitle': subtitle, 'level': level}
        count += 1
        (OUT / f'{count:02}_{id}.json').write_text(json.dumps(
            {**lesson, 'sections': sections, 'exercises': exercises},
            ensure_ascii=False, indent=2) + '\n')
print(count, 'lessons')

sentences = []
for line in (HERE / 'speaking.txt').read_text().splitlines():
    if line.startswith('# '):
        level = line[2:]
    elif line:
        sentences.append({'level': level, 'text': line})
(OUT.parent / 'speaking_sentences.json').write_text(
    json.dumps(sentences, ensure_ascii=False, indent=1) + '\n')
print(len(sentences), 'sentences')
