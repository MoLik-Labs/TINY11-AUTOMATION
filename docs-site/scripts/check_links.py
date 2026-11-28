#!/usr/bin/env python3
"""Verify generated internal links, assets, fragments and Pagefind output."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urljoin, urlsplit
import os
import sys

ROOT = Path(__file__).resolve().parents[1] / 'dist'
BASE = '/' + os.environ.get('DOCS_BASE', '/').strip('/') + '/'
if BASE == '//':
    BASE = '/'
ORIGIN = 'https://docs.invalid'


class Page(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.ids = set()
        self.links = []

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if attrs.get('id'):
            self.ids.add(attrs['id'])
        for attr in ('href', 'src'):
            if attrs.get(attr):
                self.links.append(attrs[attr])


def parse(path):
    result = Page()
    result.feed(path.read_text(encoding='utf-8'))
    return result


def url_for(path):
    relative = path.relative_to(ROOT).as_posix()
    if relative == 'index.html':
        relative = ''
    elif relative.endswith('/index.html'):
        relative = relative[:-len('index.html')]
    return ORIGIN + BASE + relative


def local_target(path):
    rel = unquote(path[len(BASE):])
    target = ROOT / rel
    if target.is_dir():
        target /= 'index.html'
    return target


def main():
    pages = {p.resolve(): parse(p) for p in ROOT.rglob('*.html')}
    errors = []
    for path, page in pages.items():
        for link in page.links:
            url = urlsplit(urljoin(url_for(path), link))
            if url.scheme not in ('http', 'https') or url.netloc != 'docs.invalid':
                continue
            if not url.path.startswith(BASE):
                errors.append(f'{path.relative_to(ROOT)}: {link!r} escapes base {BASE!r}')
                continue
            target = local_target(url.path).resolve()
            if not target.is_relative_to(ROOT.resolve()) or not target.is_file():
                errors.append(f'{path.relative_to(ROOT)}: missing target {link!r}')
                continue
            if url.fragment and target in pages and unquote(url.fragment) not in pages[target].ids:
                errors.append(f'{path.relative_to(ROOT)}: missing fragment {link!r}')
    if not (ROOT / 'pagefind/pagefind.js').is_file():
        errors.append('Pagefind index is missing')
    if len(pages) < 14:
        errors.append(f'Expected at least 14 pages; found {len(pages)}')
    if errors:
        print('\n'.join(errors), file=sys.stderr)
        return 1
    print(f'Checked {len(pages)} generated pages, internal links, fragments, assets and Pagefind ({BASE}).')
    return 0


if __name__ == '__main__':
    sys.exit(main())
