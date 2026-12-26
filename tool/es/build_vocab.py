"""Builds mobile/src/courses/spanish/vocabulary.json from the word lists next to this file.

    uv run --with wordfreq tool/es/build_vocab.py <es.jsonl>

A line is `spanish=english;other english|other forms`. Genders and forms that a
line leaves out come from the Spanish Wiktionary extract at
https://kaikki.org/dictionary/Spanish/. `_ word` is a noun without an article.
"""
import json
import re
import sys
from collections import defaultdict
from pathlib import Path

from wordfreq import zipf_frequency

HERE = Path(__file__).parent
OUT = HERE.parent.parent / 'mobile/src/courses/spanish/vocabulary.json'
POS = {'noun': 'noun', 'verb': 'verb', 'adjective': 'adj'}
# Latin American Spanish has no vosotros and, in this course, no vos.
SKIP = {'vos-form', 'imperfect-se', 'infinitive', 'table-tags',
        'inflection-template', 'diminutive', 'augmentative', 'superlative',
        'obsolete', 'archaic', 'rare', 'alternative',
        # "levántate"
        'combined-form'}

entries = defaultdict(list)
for line in open(sys.argv[1]):
    e = json.loads(line)
    entries[e['word'], e['pos']].append(e)


def article(entry):
    for t in entry['head_templates']:
        g = t['args'].get('1', '')
        if g[:1] in 'mf' and g:
            return ('los ' if g[0] == 'm' else 'las ') if g.endswith('-p') else (
                'el ' if g[0] == 'm' else 'la ')


def lookup(word, pos, wanted, english):
    """The entry with this article, best the one that has this meaning."""
    found = entries[word, POS[pos]]
    if wanted:
        found = [e for e in found if article(e) == wanted] or found
    means = lambda e: any(re.search(rf'\b{re.escape(english)}\b', g)
                          for s in e['senses'] for g in s['glosses'])
    return next(filter(means, found), found[0] if found else None)


def forms(entry, word):
    found = []
    for f in entry['forms']:
        tags = set(f.get('tags', []))
        vosotros = {'second-person', 'plural'} <= tags and 'formal' not in tags
        future_subjunctive = {'future', 'subjunctive'} <= tags
        other_word = entry['pos'] == 'noun' and tags & {'masculine', 'feminine'}
        if (tags and not tags & SKIP and not other_word and not vosotros and not future_subjunctive
                and re.fullmatch(r'[a-záéíóúüñ]{2,}', f['form'])):
            found.append(f['form'])
    return [f for f in dict.fromkeys(found) if f != word]


ids = {}
if OUT.exists():
    ids = {(w['target'], w['pos']): w['id'] for w in json.loads(OUT.read_text())}
words = []
for level in ('a1', 'a2', 'b1'):
    batch = []
    for line in (HERE / f'words_{level}.txt').read_text().splitlines():
        if line.startswith('# '):
            pos = line[2:]
            continue
        line, listed, extra = line.partition('|')
        word, english = line.split('=')
        known = english.split(';')
        front = None
        if pos == 'noun' and (m := re.match(r'(el |la |los |las |_ )(.*)', word)):
            front, word = m[1].replace('_ ', ''), m[2]
        head = re.sub('se$', '', word) if pos == 'verb' else word
        head = head.split()[0] if pos in ('noun', 'verb') else head
        entry = lookup(head, pos, front, known[0]) if pos in POS else None
        if pos in POS and not entry and not listed:
            sys.exit(f'"{word}" is not in Wiktionary: list its forms')
        others = [f for f in extra.split(',') if f] if listed else (
            forms(entry, word) if entry else [])
        if pos == 'noun':
            front = front if front is not None else entry and article(entry)
            if front is None:
                sys.exit(f'No gender for "{word}"')
            word = front + word
        if pos == 'verb':
            known = [f'to {k}' for k in known]
        batch.append({'target': word, 'forms': others, 'known': known,
                      'level': level, 'pos': pos})
    counted = lambda w: re.sub(r'^(el|la|los|las) (?=.)', '', w['target'])
    words += sorted(batch, key=lambda w: -zipf_frequency(counted(w), 'es'))

seen = defaultdict(list)
for w in words:
    seen[w['target'], w['pos']].append(w['level'])
if twice := {k: v for k, v in seen.items() if len(v) > 1}:
    sys.exit(f'Listed twice: {twice}')
free = max(ids.values(), default=0)
for w in words:
    key = w['target'], w['pos']
    if key not in ids:
        free += 1
        ids[key] = free
OUT.parent.mkdir(exist_ok=True)
OUT.write_text(json.dumps([{'id': ids[w['target'], w['pos']], **w} for w in words],
                          ensure_ascii=False, indent=1) + '\n')
print(len(words), 'words')
