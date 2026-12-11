"""
Convertit les sources de contenu au format compact (content-src/*.txt) en fichiers TypeScript.

    python scripts/gen-content.py            # toutes les sources
    python scripts/gen-content.py b01.txt    # une source

FORMAT DES UNITÉS (niveaux B et C, tout en anglais)
---------------------------------------------------
@unit B 12                       niveau + numéro (le titre vient de syllabus.ts)
@summary One-line summary.
## Lesson block title
Rule text (one or more lines, joined with a space; an empty line = new paragraph).
T: Head 1 | Head 2               table row (first T: line = header)
E: Example sentence.             example
### gap: Instruction
Prompt with ___ and ___ => ans1 | alt1 ; ans2 ## explanation (optional)
### choice: Instruction
Prompt => wrong | *right | wrong ## explanation
### order: Instruction
Word / chunk / chunk. => accepted alternative | another ## explanation
### correct: Instruction            (prompt is a wrong sentence)
Wrong sentence. => Right sentence. | Alternative.
### transform: Instruction
Prompt. => Answer. | Alternative.
### match: Instruction
left => right

FORMAT DES LECTURES (content-src/reading-*.txt)
-----------------------------------------------
@reading B-some-id | Title | Titre FR (niveau A seulement)
Paragraphs (empty line = new paragraph).
= word => traduction             glossary (niveau A)
? Question => wrong | *right | wrong
@file B/r03                      (avant un groupe de lectures : fichier de sortie)
"""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / 'content-src'
CONTENT = ROOT / 'src' / 'content'


def q(s):
    return json.dumps(s, ensure_ascii=False)


def syllabus():
    """Numéro → (titre, id de section, rang de la section) pour B et C."""
    text = (CONTENT / 'syllabus.ts').read_text(encoding='utf-8')
    out = {}
    for level in 'BC':
        block = text[text.index(f'const {level}: Level'):]
        block = block[: block.index('\n}\n')]
        for rank, m in enumerate(re.finditer(r"s\('([^']+)', '[^']*', (\d+), \[(.*?)\]\),", block, re.S), 1):
            sid, first, body = m.group(1), int(m.group(2)), m.group(3)
            titles = re.findall(r"'((?:[^'\\]|\\.)*)'", body)
            for i, t in enumerate(titles):
                out[(level, first + i)] = (t, sid, rank)
    return out


def split_explain(line):
    if ' ## ' in line:
        a, b = line.split(' ## ', 1)
        return a.strip(), b.strip()
    return line.strip(), None


def alts(s):
    return [x.strip() for x in s.split(' | ') if x.strip()]


class Err(Exception):
    pass


def parse_item(kind, line, ctx):
    body, explain = split_explain(line)
    item = {}
    if kind == 'match':
        left, right = body.split(' => ')
        return [left.strip(), right.strip()]
    if ' => ' not in body and kind != 'order':
        raise Err(f'{ctx}: « => » manquant : {line}')
    prompt, _, ans = body.partition(' => ')
    prompt = prompt.strip()
    if kind == 'gap':
        blanks = [alts(b) for b in ans.split(' ; ')]
        if prompt.count('___') != len(blanks):
            raise Err(f'{ctx}: {prompt.count("___")} trous mais {len(blanks)} réponses : {line}')
        item = {'prompt': prompt, 'blanks': blanks}
    elif kind == 'choice':
        opts = alts(ans)
        stars = [i for i, o in enumerate(opts) if o.startswith('*')]
        if len(stars) != 1:
            raise Err(f'{ctx}: il faut exactement une option avec * : {line}')
        opts = [o.lstrip('*').strip() for o in opts]
        if len(set(opts)) != len(opts):
            raise Err(f'{ctx}: options en double : {line}')
        item = {'prompt': prompt, 'options': opts, 'answer': stars[0]}
    elif kind == 'order':
        words = [w.strip() for w in prompt.split(' / ')]
        if len(words) < 3:
            raise Err(f'{ctx}: au moins 3 morceaux : {line}')
        item = {'words': words}
        if ans.strip():
            item['alt'] = alts(ans)
    else:  # correct / transform
        item = {'prompt': prompt, 'answers': alts(ans)}
    if explain:
        item['explain'] = explain
    return item


def ts_value(v, indent=0):
    pad = '  ' * indent
    if isinstance(v, dict):
        inner = ', '.join(f'{k}: {ts_value(x)}' for k, x in v.items())
        return '{ ' + inner + ' }'
    if isinstance(v, list):
        return '[' + ', '.join(ts_value(x) for x in v) + ']'
    if isinstance(v, str):
        return q(v)
    return json.dumps(v)


def render_unit(u, title):
    L = []
    L.append("import { defineUnit } from '../../schema'\n")
    L.append('export default defineUnit({')
    L.append(f"  level: '{u['level']}',")
    L.append(f"  number: {u['number']},")
    L.append(f'  title: {q(title)},')
    L.append(f"  summary: {{ en: {q(u['summary'])} }},")
    L.append('  lesson: [')
    for b in u['lesson']:
        L.append('    {')
        L.append(f"      title: {q(b['title'])},")
        L.append(f"      en: {q(b['en'])},")
        if b['table']:
            L.append('      table: [')
            for row in b['table']:
                L.append(f'        {ts_value(row)},')
            L.append('      ],')
        L.append('      examples: [')
        for e in b['examples']:
            L.append(f'        {{ en: {q(e)} }},')
        L.append('      ],')
        L.append('    },')
    L.append('  ],')
    L.append('  exercises: [')
    for ex in u['exercises']:
        L.append('    {')
        L.append(f"      type: '{ex['type']}',")
        L.append(f"      instruction: {{ en: {q(ex['instruction'])} }},")
        key = 'pairs' if ex['type'] == 'match' else 'items'
        L.append(f'      {key}: [')
        for it in ex['items']:
            L.append(f'        {ts_value(it)},')
        L.append('      ],')
        L.append('    },')
    L.append('  ],')
    L.append('})')
    return '\n'.join(L) + '\n'


def parse_units(path, syl):
    units = []
    cur = block = ex = None
    para = []

    def flush_para():
        nonlocal para
        if block is not None and para:
            text = ' '.join(para).strip()
            block['en'] = (block['en'] + '\n\n' + text).strip() if block['en'] else text
        para = []

    for n, raw in enumerate(path.read_text(encoding='utf-8').splitlines(), 1):
        line = raw.rstrip()
        ctx = f'{path.name}:{n}'
        if line.startswith('@unit '):
            flush_para()
            _, level, num = line.split()
            cur = {'level': level, 'number': int(num), 'summary': '', 'lesson': [], 'exercises': []}
            units.append(cur)
            block = ex = None
        elif line.startswith('@summary '):
            cur['summary'] = line[9:].strip()
        elif line.startswith('### '):
            flush_para()
            block = None
            m = re.match(r'### (gap|choice|order|correct|transform|match):\s*(.+)', line)
            if not m:
                raise Err(f'{ctx}: exercice inconnu : {line}')
            ex = {'type': m.group(1), 'instruction': m.group(2).strip(), 'items': []}
            cur['exercises'].append(ex)
        elif line.startswith('## '):
            flush_para()
            ex = None
            block = {'title': line[3:].strip(), 'en': '', 'table': [], 'examples': []}
            cur['lesson'].append(block)
        elif ex is not None:
            if line.strip():
                ex['items'].append(parse_item(ex['type'], line.strip(), ctx))
        elif block is not None:
            if line.startswith('T: '):
                flush_para()
                block['table'].append([c.strip() for c in line[3:].split(' | ')])
            elif line.startswith('E: '):
                flush_para()
                block['examples'].append(line[3:].strip())
            elif not line.strip():
                flush_para()
            else:
                para.append(line.strip())
        elif line.strip() and not line.startswith('//'):
            raise Err(f'{ctx}: ligne hors bloc : {line}')
    flush_para()

    written = []
    for u in units:
        key = (u['level'], u['number'])
        if key not in syl:
            raise Err(f"{path.name}: unité {key} absente du programme")
        title, sid, rank = syl[key]
        nq = sum(1 if e['type'] == 'match' else len(e['items']) for e in u['exercises'])
        for b in u['lesson']:
            if not b['en']:
                raise Err(f"{path.name}: unité {key} : bloc « {b['title']} » sans texte")
        for e in u['exercises']:
            if e['type'] == 'match' and len({r for _, r in e['items']}) != len(e['items']):
                raise Err(f"{path.name}: unité {key} : réponses en double dans un exercice match")
        if len(u['lesson']) < 2 or len(u['exercises']) < 5 or nq < 25:
            raise Err(f"{path.name}: unité {key} trop courte ({len(u['lesson'])} blocs, {len(u['exercises'])} exercices, {nq} questions)")
        folder = CONTENT / u['level'] / f"{rank:02d}-{sid.split('-', 1)[1]}"
        folder.mkdir(parents=True, exist_ok=True)
        out = folder / f"u{u['number']:03d}.ts"
        out.write_text(render_unit(u, title), encoding='utf-8')
        written.append(f"{u['level']}-{u['number']:03d} ({nq} q)")
    return written


def parse_readings(path):
    files = {}
    cur = None
    target = None
    para = []

    def flush():
        nonlocal para
        if cur is not None and para:
            cur['paras'].append(' '.join(para))
        para = []

    for n, raw in enumerate(path.read_text(encoding='utf-8').splitlines(), 1):
        line = raw.rstrip()
        ctx = f'{path.name}:{n}'
        if line.startswith('@file '):
            flush()
            target = line[6:].strip()
            files.setdefault(target, [])
            cur = None
        elif line.startswith('@reading '):
            flush()
            parts = [p.strip() for p in line[9:].split(' | ')]
            rid, title = parts[0], parts[1]
            cur = {'id': rid, 'level': rid[0], 'title': title, 'paras': [], 'glossary': [], 'questions': []}
            if len(parts) > 2:
                cur['titleFr'] = parts[2]
            if target is None:
                raise Err(f'{ctx}: @file manquant')
            files[target].append(cur)
        elif line.startswith('= '):
            flush()
            w, t = line[2:].split(' => ')
            cur['glossary'].append([w.strip(), t.strip()])
        elif line.startswith('? '):
            flush()
            cur['questions'].append(parse_item('choice', line[2:], ctx))
        elif not line.strip():
            flush()
        elif cur is not None:
            para.append(line.strip())
    flush()

    written = []
    for target, rs in files.items():
        L = ["import type { Reading } from '../../schema'\n", 'const texts: Reading[] = [']
        for r in rs:
            if len(r['questions']) < 3:
                raise Err(f"{r['id']}: au moins 3 questions")
            words = len(' '.join(r['paras']).split())
            lo, hi = {'A': (100, 220), 'B': (200, 420), 'C': (300, 650)}[r['level']]
            if not lo <= words <= hi:
                raise Err(f"{r['id']}: {words} mots (attendu {lo}-{hi})")
            if r['level'] == 'A' and (not r['glossary'] or 'titleFr' not in r):
                raise Err(f"{r['id']}: titre FR et glossaire requis au niveau A")
            if r['level'] != 'A' and (r['glossary'] or 'titleFr' in r):
                raise Err(f"{r['id']}: pas de français aux niveaux B/C")
            L.append('  {')
            L.append(f"    id: {q(r['id'])},")
            L.append(f"    level: '{r['level']}',")
            L.append(f"    title: {q(r['title'])},")
            if 'titleFr' in r:
                L.append(f"    titleFr: {q(r['titleFr'])},")
            L.append(f"    text: {q((chr(10) * 2).join(r['paras']))},")
            if r['glossary']:
                L.append(f"    glossary: {ts_value(r['glossary'])},")
            L.append('    questions: [')
            for it in r['questions']:
                L.append(f'      {ts_value(it)},')
            L.append('    ],')
            L.append('  },')
        L.append(']\n\nexport default texts\n')
        out = CONTENT / 'reading' / f'{target}.ts'
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_text('\n'.join(L), encoding='utf-8')
        written.append(f'{target} ({len(rs)} textes)')
    return written


def main():
    syl = syllabus()
    names = sys.argv[1:]
    paths = [SRC / n for n in names] if names else sorted(SRC.glob('*.txt'))
    ok = True
    for p in paths:
        try:
            if p.name.startswith('reading'):
                res = parse_readings(p)
            else:
                res = parse_units(p, syl)
            print(f'{p.name}: ' + ', '.join(res))
        except Err as e:
            ok = False
            print('ERREUR', e)
    sys.exit(0 if ok else 1)


if __name__ == '__main__':
    main()
