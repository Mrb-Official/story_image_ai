// Run: node server.js   (Node 18+, no npm install)
const http = require('http');
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

const JOBS = path.join(__dirname, 'jobs');
const BATCH = 5;
let queue = [], current = null, failed = 0, starting = false;

const send = (res, code, data, type = 'application/json') => {
  res.writeHead(code, { 'Content-Type': type });
  res.end(type === 'application/json' ? JSON.stringify(data) : data);
};
const body = req => new Promise((ok, no) => {
  let s = '';
  req.on('data', c => { s += c; if (s.length > 1e4) req.destroy(); });
  req.on('end', () => { try { ok(JSON.parse(s)); } catch (e) { no(e); } });
});

async function products(store) {
  const url = new URL(/^https?:\/\//.test(store) ? store : 'https://' + store);
  const r = await fetch(`https://${url.hostname}/products.json?limit=30`);
  if (!r.ok) throw new Error('Store returned ' + r.status);
  return (await r.json()).products.filter(p => p.images[0]).map(p => ({
    title: p.title, price: p.variants[0].price,
    compareAtPrice: p.variants[0].compare_at_price, image: p.images[0].src,
  }));
}

const pickFour = list => list.map(p => [Math.random(), p]).sort((a, b) => a[0] - b[0]).slice(0, 4).map(x => x[1]);

function next() {
  if (current || !queue.length) return;
  const job = queue.shift();
  current = job.id;
  const dir = path.join(JOBS, job.id);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'job.json'), JSON.stringify(job, null, 2));

  // The prompt holds no store text. Store data stays in job.json.
  const agent = spawn('agy', ['-p', `Follow AGENTS.md and complete jobs/${job.id}/job.json`], { cwd: __dirname });
  const log = fs.createWriteStream(path.join(dir, 'agent.log'));
  agent.stdout.pipe(log, { end: false });
  agent.stderr.pipe(log, { end: false });
  const timer = setTimeout(() => agent.kill(), 20 * 60 * 1000);
  let ended = false;
  const finish = () => {
    if (ended) return;
    ended = true;
    clearTimeout(timer);
    if (!fs.existsSync(path.join(dir, 'story.png'))) failed++;
    current = null;
    next();
  };
  agent.on('error', e => { log.write(e.message); finish(); });
  agent.on('close', finish);
}

function gallery() {
  const ids = fs.existsSync(JOBS) ? fs.readdirSync(JOBS).sort().reverse() : [];
  return ids.filter(id => id !== current && fs.existsSync(path.join(JOBS, id, 'story.png'))).map(id => {
    try { return { id, look: fs.readFileSync(path.join(JOBS, id, 'theme.txt'), 'utf8').trim().slice(0, 40) }; }
    catch { return { id }; }
  });
}

http.createServer(async (req, res) => {
  try {
    if (!/^(localhost|\d+\.\d+\.\d+\.\d+):3000$/.test(req.headers.host)) return send(res, 403, {});
    const { pathname } = new URL(req.url, 'http://localhost');
    const local = ['127.0.0.1', '::1', '::ffff:127.0.0.1'].includes(req.socket.remoteAddress);

    if (pathname === '/api/gallery')
      return send(res, 200, { images: gallery(), pending: queue.length + (current ? 1 : 0), failed, local });

    if (req.method === 'POST' && pathname === '/api/generate') {
      if (!local) return send(res, 403, { error: 'Create from the computer.' });
      if (req.headers['content-type'] !== 'application/json') return send(res, 415, {});
      if (current || queue.length || starting) return send(res, 409, { error: 'Already creating.' });
      starting = true;
      try {
        const list = await products((await body(req)).store);
        if (!list.length) throw new Error('No products with photos.');
        const stamp = Date.now();
        failed = 0;
        queue = Array.from({ length: BATCH }, (_, i) => ({ id: String(stamp + i), products: pickFour(list) }));
      } finally { starting = false; }
      next();
      return send(res, 200, {});
    }

    const img = pathname.match(/^\/jobs\/(\d+)\/story\.png$/);
    if (img) return send(res, 200, fs.readFileSync(path.join(JOBS, img[1], 'story.png')), 'image/png');
    if (pathname === '/') return send(res, 200, fs.readFileSync(path.join(__dirname, 'index.html')), 'text/html; charset=utf-8');
    send(res, 404, {});
  } catch (e) {
    send(res, 500, { error: e.message });
  }
}).listen(3000, '0.0.0.0', () => {
  console.log('Computer: http://localhost:3000');
  for (const n of Object.values(require('os').networkInterfaces()).flat())
    if (n.family === 'IPv4' && !n.internal) console.log(`Phone:    http://${n.address}:3000`);
});