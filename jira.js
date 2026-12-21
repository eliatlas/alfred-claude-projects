function run(argv) {
  const SITE = 'eliatlas.atlassian.net';
  const PROJECTS = [
    ['APPA', 'App Analytics'], ['BUB', 'Bubbles'], ['CAN', 'Creators Analytics'],
    ['HUNT', 'Secondhand Hunt'], ['MART', 'Martin Coder'], ['NEU', 'NEU Neuro Game'], ['TIL', 'Tiles'],
  ];
  const q = (argv[0] || '').trim();
  const m = q.match(/\b([A-Za-z][A-Za-z0-9]+)-(\d+)\b/) || q.match(/([A-Za-z][A-Za-z0-9]+)[\s_]*(\d+)/);
  if (m) {
    const key = m[1].toUpperCase() + '-' + m[2];
    return JSON.stringify({ items: [{ title: 'Open ' + key, subtitle: SITE + '/browse/' + key, arg: key }] });
  }
  const f = q.toUpperCase().replace(/[-\s]+$/, '');
  const items = PROJECTS
    .filter(([k, n]) => !f || k.startsWith(f) || n.toUpperCase().includes(f))
    .map(([k, n]) => ({ title: k, subtitle: n + ' — Enter, then type the ticket number', valid: false, autocomplete: k + '-' }));
  if (!items.length) items.push({ title: 'No ticket key in "' + q + '"', subtitle: 'Type or paste something like BUB-788', valid: false });
  return JSON.stringify({ items });
}
