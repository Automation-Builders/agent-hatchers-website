#!/usr/bin/env python3
"""Refresh /learn/ from the Dashboard repo, in one command.

Learn is written in the Dashboard repo and built there as a plain static site
(the public edition only). This script builds it, copies it to learn/, checks
nothing private came with it, and rewrites the Learn lines of sitemap.xml.

Usage (from this repo's root):
    python3 scripts/update-learn.py <path to a Dashboard checkout>

The Dashboard checkout needs its client dependencies installed
(LibreChat/client: npm ci). Then review `git diff` and open a pull request.
"""
import os
import re
import shutil
import subprocess
import sys

SITE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ORIGIN = 'https://agenthatchers.com'
OUT = os.path.join(SITE, 'learn')

# Strings that must never be in the public site: staff pages, internal
# hosts and channels, server routes.
FORBIDDEN = ['staff-', 'hatch-stable', 'tskey', '.ts.net', 'mail-mcp', '/api/hermes',
             'sourceMappingURL']
# Shared code names a style for staff pages; the public build has none, so the
# class is renamed here to keep the check above strict.
RENAMES = {'learn-staff-tag': 'learn-team-tag'}


def fail(msg):
    sys.exit(f'update-learn: {msg}')


def front(src, key):
    m = re.search(rf'^{key}:(.*)$', src, re.M)
    return m.group(1).strip() if m else ''


def main():
    if len(sys.argv) != 2:
        fail('give the path to a Dashboard checkout')
    client = os.path.join(os.path.abspath(sys.argv[1]), 'LibreChat', 'client')
    content = os.path.join(client, 'src', 'components', 'Learn', 'content')
    dist = os.path.join(client, 'dist-learn')
    if not os.path.isdir(content):
        fail(f'no Learn pages under {client}')

    env = dict(os.environ, LEARN_SITE_ORIGIN=ORIGIN, LEARN_SITE_BASE='/learn/')
    subprocess.run(['npm', 'run', 'learn:site'], cwd=client, env=env, check=True)

    shutil.rmtree(OUT, ignore_errors=True)
    # pages.txt feeds the sitemap below; 404.html is not used under a folder.
    shutil.copytree(dist, OUT, ignore=shutil.ignore_patterns('pages.txt', '404.html', '*.map'))

    for root, _, files in os.walk(OUT):
        for name in files:
            path = os.path.join(root, name)
            if not name.endswith(('.js', '.css', '.html')):
                continue
            text = open(path, encoding='utf8').read()
            for old, new in RENAMES.items():
                text = text.replace(old, new)
            open(path, 'w', encoding='utf8').write(text)
            for bad in FORBIDDEN:
                if bad in text:
                    fail(f'{os.path.relpath(path, SITE)} contains "{bad}"')

    # No sentence of a page outside the public edition may reach the site.
    bundle = ''
    for root, _, files in os.walk(OUT):
        for name in files:
            if name.endswith(('.js', '.html')):
                bundle += open(os.path.join(root, name), encoding='utf8').read()
    bundle = bundle.replace('\\n', ' ').replace('\\"', '"')
    pages = []
    for name in sorted(os.listdir(content)):
        if not name.endswith('.md'):
            continue
        src = open(os.path.join(content, name), encoding='utf8').read()
        if 'public' in front(src, 'editions').split():
            pages.append((name[:-3], front(src, 'updated')))
            continue
        for line in src.split('---', 2)[-1].splitlines():
            line = re.sub(r'[*_`>#\[\]|]', '', line).strip()
            if len(line) >= 45 and line[:45] in bundle:
                fail(f'text of {name} (not public) is in the build: "{line[:60]}"')
    for slug, _ in pages:
        if not os.path.isfile(os.path.join(OUT, slug, 'index.html')):
            fail(f'learn/{slug}/index.html is missing')

    newest = max(day for _, day in pages)
    rows = [f'  <url><loc>{ORIGIN}/learn/</loc><lastmod>{newest}</lastmod>'
            '<changefreq>weekly</changefreq><priority>0.6</priority></url>']
    rows += [f'  <url><loc>{ORIGIN}/learn/{slug}/</loc><lastmod>{day}</lastmod>'
             '<changefreq>monthly</changefreq><priority>0.5</priority></url>'
             for slug, day in pages]
    sitemap = os.path.join(SITE, 'sitemap.xml')
    xml = open(sitemap, encoding='utf8').read()
    block = '  <!-- learn:start (scripts/update-learn.py writes these) -->\n' + \
        '\n'.join(rows) + '\n  <!-- learn:end -->'
    if '<!-- learn:start' in xml:
        xml = re.sub(r'  <!-- learn:start.*?<!-- learn:end -->', lambda _: block, xml, flags=re.S)
    else:
        xml = xml.replace('</urlset>', block + '\n</urlset>')
    open(sitemap, 'w', encoding='utf8').write(xml)
    print(f'update-learn: {len(pages)} pages in learn/, sitemap updated. Review git diff.')


if __name__ == '__main__':
    main()
