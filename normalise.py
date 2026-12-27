"""Generate compact Python casefold data with python3 normalise.py."""
import json
import sys
from pathlib import Path
from unicodedata import unidata_version


def clean(text, mode, trim, punctuation, spaces):
    value = text if mode == 'keep' else getattr(text, mode)()
    if trim:
        value = value.strip()
    for char in punctuation:
        value = value.replace(char, ' ')
    if spaces:
        value = ' '.join(value.split())
    return value


if __name__ == '__main__':
    chars = map(chr, range(sys.maxunicode + 1))
    table = {c: c.casefold() for c in chars if c.casefold() != c}
    Path('fold.mjs').write_text(f'// Unicode {unidata_version} via CPython\nexport default '
                                 + json.dumps(table, ensure_ascii=True) + '\n')
