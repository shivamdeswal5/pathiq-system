"""Shared UI is copied between the web apps (each is its own repository). Fails when a copy differs from labOS-app's."""
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / 'labOS-app' / 'src'
SHARED = ['components', 'hooks', 'lib']
DIFFERENT_ON_PURPOSE = {
    # The same job in the admin panel's own words, or with its own menu.
    ('labOS-admin', 'components/shared/page-fault/index.tsx'),
    ('labOS-admin', 'components/shared/page-not-found/index.tsx'),
    ('labOS-admin', 'components/layout/top-bar/index.tsx'),
    ('labOS-admin', 'components/layout/bottom-bar/index.tsx'),
    ('labOS-admin', 'components/layout/account-panel/index.tsx'),
    ('labOS-admin', 'components/layout/nav-items/use-nav-items.ts'),
}

different, compared = [], 0
for folder in SHARED:
    for file in (SOURCE / folder).rglob('*.ts*'):
        path = file.relative_to(SOURCE).as_posix()
        for app in ('labOS-admin', 'labOS-web'):
            copy = ROOT / app / 'src' / path
            # labOS-web still has the old look. Take this out when it gets the new one.
            if app == 'labOS-web' and folder == 'components':
                continue
            if (app, path) in DIFFERENT_ON_PURPOSE or not copy.exists():
                continue
            compared += 1
            if copy.read_bytes() != file.read_bytes():
                different.append(f'{app}/src/{path}')

for path in different:
    print(f'differs from labOS-app: {path}')
print(f'{compared} copies compared, {len(different)} differ')
sys.exit(1 if different else 0)
