"""Shared UI is copied between the web apps (each is its own repository). Fails when a copy differs from labOS-app's."""
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / 'labOS-app' / 'src'
# Not components/: labOS-app has the new design since 2026-12-24, the other two apps still the old one. Add it back when they follow.
SHARED = ['hooks', 'lib']
DIFFERENT_ON_PURPOSE = {('labOS-admin', 'lib/formatters.ts')}  # the admin panel needs only a few of them

different, compared = [], 0
for folder in SHARED:
    for file in (SOURCE / folder).rglob('*.ts*'):
        path = file.relative_to(SOURCE).as_posix()
        for app in ('labOS-admin', 'labOS-web'):
            copy = ROOT / app / 'src' / path
            if (app, path) in DIFFERENT_ON_PURPOSE or not copy.exists():
                continue
            compared += 1
            if copy.read_bytes() != file.read_bytes():
                different.append(f'{app}/src/{path}')

for path in different:
    print(f'differs from labOS-app: {path}')
print(f'{compared} copies compared, {len(different)} differ')
sys.exit(1 if different else 0)
