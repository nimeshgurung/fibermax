const SIGNAL =
  '<svg width="18" height="12" viewBox="0 0 18 12"><rect x="0" y="7.5" width="3.2" height="4.5" rx="1"/><rect x="4.8" y="5.2" width="3.2" height="6.8" rx="1"/><rect x="9.6" y="2.8" width="3.2" height="9.2" rx="1"/><rect x="14.4" y="0.4" width="3.2" height="11.6" rx="1"/></svg>';

const WIFI =
  '<svg width="16" height="12" viewBox="0 0 16 12"><path d="M8 2.3c2.4 0 4.6.9 6.2 2.5l1.2-1.25A10.4 10.4 0 0 0 8 .5 10.4 10.4 0 0 0 .6 3.55L1.8 4.8A8.7 8.7 0 0 1 8 2.3Zm0 3.5c1.45 0 2.8.55 3.8 1.45l1.2-1.25A7.2 7.2 0 0 0 8 4.05 7.2 7.2 0 0 0 3 6l1.2 1.25A5.5 5.5 0 0 1 8 5.8Zm0 3.45c.55 0 1.05.2 1.4.55L8 11.3 6.6 9.8c.35-.35.85-.55 1.4-.55Z"/></svg>';

const BATTERY =
  '<svg width="27" height="13" viewBox="0 0 27 13"><rect x="0.5" y="0.5" width="23" height="12" rx="3.8" fill="none" stroke="currentColor" stroke-opacity="0.38"/><path d="M25 4.4c.8.3 1.4 1.1 1.4 2.1s-.6 1.8-1.4 2.1Z" fill-opacity="0.4"/><rect x="2" y="2" width="20" height="9" rx="2.4"/></svg>';

export const STATUS_BAR = [
  [
    '<div class="status" aria-hidden="true"><span>9:41</span><i></i></div>',
    `<div class="status" aria-hidden="true"><span>9:41</span><b class="sb-icons">${SIGNAL}${WIFI}${BATTERY}</b></div>`,
  ],
];

export const STATUS_STYLE =
  '.status span{font:600 17px/1 -apple-system,"SF Pro Text",system-ui,sans-serif;letter-spacing:-.02em;padding-left:6px}.status .sb-icons{display:flex;align-items:center;gap:6px;padding-right:4px}.status svg{display:block;fill:currentColor}';
