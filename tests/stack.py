"""Audit history and the offline manifest at each branch boundary."""
import re
import subprocess as sp
from pathlib import Path

def git(*args):
    return sp.check_output(['git',*args],text=True).strip()

parent='main'
branches=git('branch','--format=%(refname:short)','--list','synapse/m*').splitlines()
assert len(branches)==17
for n,branch in enumerate(branches,1):
    assert branch.startswith(f'synapse/m{n:02}-')
    git('merge-base','--is-ancestor',parent,branch)
    paths=set(git('ls-tree','-r','--name-only',branch).splitlines())
    worker=git('show',branch+':sw.js')
    assets=set(re.findall(r"'\./([^']+)'",worker))
    assert assets<=paths
    for file in paths:
        if '/' in file or not file.endswith(('.html','.mjs')) or file=='reproduce.mjs':continue
        assert file in assets,file
        body=git('show',branch+':'+file)
        if file.endswith('.html'):
            for line in body.splitlines():
                if 'type="range"' in line:
                    label=re.search('label for="([^"]+)"',line)[1]
                    assert f'id="{label}"' in line
        for target in re.findall(r"""(?:src="|href="|from ['"]\./)([\w.-]+\.(?:html|css|mjs))""",body):
            assert target in assets,(branch,file,target)
    assert 'min-height:46px' in git('show',branch+':style.css')
    print(n,branch,len(assets))
    parent=branch
