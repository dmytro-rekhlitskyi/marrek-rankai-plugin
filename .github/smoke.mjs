// Installs the browser the way the SessionStart hook does, then starts the bundled MCP server as Claude Code does
// and asks for its tools. Node built-ins only.
import { spawn, spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const plugin = fileURLToPath(new URL('../plugin', import.meta.url));
const data = mkdtempSync(path.join(tmpdir(), 'rankai plugin '));
const env = { ...process.env, CLAUDE_PLUGIN_ROOT: plugin, CLAUDE_PLUGIN_DATA: data };

spawnSync(process.execPath, [path.join(plugin, 'hooks/setup.mjs'), '--foreground'], { env, stdio: 'inherit' });
if (!existsSync(path.join(data, 'ready.json'))) {
  console.error('the hook did not finish:', existsSync(path.join(data, 'failed.json')) ? readFileSync(path.join(data, 'failed.json'), 'utf8') : 'no failed.json');
  process.exit(1);
}

const server = spawn(process.execPath, [path.join(plugin, 'server/index.js')], {
  env: { ...env, RANKAI_API_URL: 'https://rankai.marrek.app', RANKAI_API_TOKEN: '', RANKAI_DATA_DIR: data, PLAYWRIGHT_BROWSERS_PATH: path.join(data, 'browsers') },
  stdio: ['pipe', 'pipe', 'inherit'],
});
const fail = (why) => { console.error(why); server.kill(); process.exit(1); };
setTimeout(() => fail('the server did not answer in 2 minutes'), 120_000);
server.on('exit', (code) => fail(`the server stopped with code ${code}`));

const waiting = new Map();
let buffer = '';
server.stdout.on('data', (chunk) => {
  buffer += chunk;
  for (let end = buffer.indexOf('\n'); end >= 0; end = buffer.indexOf('\n')) {
    const message = JSON.parse(buffer.slice(0, end));
    buffer = buffer.slice(end + 1);
    waiting.get(message.id)?.(message);
  }
});
let id = 0;
const send = (message) => server.stdin.write(`${JSON.stringify({ jsonrpc: '2.0', ...message })}\n`);
const ask = (method, params) => new Promise((resolve) => { waiting.set(++id, resolve); send({ id, method, params }); });

const hello = await ask('initialize', { protocolVersion: '2025-06-18', capabilities: {}, clientInfo: { name: 'smoke', version: '1' } });
const { version } = JSON.parse(readFileSync(path.join(plugin, '.claude-plugin/plugin.json'), 'utf8'));
if (hello.result?.serverInfo?.version !== version) fail(`server version ${hello.result?.serverInfo?.version}, plugin version ${version}`);
send({ method: 'notifications/initialized' });
const { tools } = (await ask('tools/list', {})).result;
if (!tools.some((t) => t.name === 'list_routes')) fail('the server has no list_routes tool');
console.warn(`ok: version ${version}, ${tools.length} tools, browser installed`);
server.removeAllListeners('exit');
server.kill();
process.exit(0);
