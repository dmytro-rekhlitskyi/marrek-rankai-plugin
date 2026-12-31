#!/usr/bin/env node
// SessionStart hook of the seo-geo-aeo plugin. Installs the server's external packages
// (playwright-core, lighthouse, chrome-launcher) and Chromium into ${CLAUDE_PLUGIN_DATA}, in a detached background
// process, so the session starts at once. Never fails: every outcome exits 0. Node built-ins only.
//
//   node setup.mjs               the hook: returns at once; installs in the background when needed
//   node setup.mjs --foreground  install now, with output (the retry command shown to the user after a failure)
//
// Files in the data folder: package.json (copy of server/runtime-package.json), node_modules/, browsers/,
// setup.lock (PID of the installer), ready.json or failed.json ({step, code, log}), setup.log.
// Tests: RANKAI_SETUP_NPM replaces npm, RANKAI_SETUP_DETACH=0 installs in the hook's own process.
import { spawn, spawnSync } from 'node:child_process';
import { appendFileSync, copyFileSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const self = fileURLToPath(import.meta.url);
const args = process.argv.slice(2);
const root = process.env.CLAUDE_PLUGIN_ROOT || dirname(dirname(self));
const data = process.env.CLAUDE_PLUGIN_DATA;
const npm = process.env.RANKAI_SETUP_NPM || 'npm';
const foreground = args.includes('--foreground');
const runtime = join(root, 'server', 'runtime-package.json');
const at = (name) => join(data, name);

function read(file) {
  try {
    return readFileSync(file, 'utf8');
  } catch {
    return null;
  }
}

function alive(pid) {
  if (!Number.isInteger(pid) || pid <= 0) return false;
  try {
    process.kill(pid, 0);
    return true;
  } catch (e) {
    return e.code === 'EPERM';
  }
}

const installing = () => alive(Number((read(at('setup.lock')) ?? '').trim()));
const upToDate = () => read(runtime) !== null && read(runtime) === read(at('package.json')) && existsSync(at('ready.json'));

function run(cmd, cmdArgs, opts, say) {
  // On Windows npm is npm.cmd, which Node only starts through a shell. Its arguments are fixed words, never input.
  const shell = process.platform === 'win32' && cmd === 'npm';
  const r = spawnSync(cmd, cmdArgs, { ...opts, shell, windowsHide: true, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
  say(`$ ${cmd} ${cmdArgs.join(' ')}\n${r.stdout ?? ''}${r.stderr ?? ''}`.trimEnd());
  if (r.error) throw Object.assign(new Error(r.error.message), { code: r.error.code ?? 1 });
  if (r.status !== 0) throw Object.assign(new Error(`exit code ${r.status}`), { code: r.status ?? 1 });
}

function install() {
  mkdirSync(data, { recursive: true });
  const log = at('setup.log');
  const say = (message) => {
    appendFileSync(log, `[${new Date().toISOString()}] ${message}\n`);
    if (foreground) console.log(message);
  };
  writeFileSync(at('setup.lock'), String(process.pid));
  rmSync(at('ready.json'), { force: true });
  rmSync(at('failed.json'), { force: true });
  let step = 'copy';
  try {
    copyFileSync(runtime, at('package.json'));
    step = 'npm';
    run(npm, ['install', '--no-audit', '--no-fund', '--omit=dev'], { cwd: data, env: process.env }, say);
    step = 'chromium';
    const browsers = at('browsers');
    run(process.execPath, [join(data, 'node_modules', 'playwright-core', 'cli.js'), 'install', 'chromium'],
      { cwd: data, env: { ...process.env, PLAYWRIGHT_BROWSERS_PATH: browsers } }, say);
    const versions = JSON.parse(read(at('package.json'))).dependencies;
    writeFileSync(at('ready.json'), `${JSON.stringify({ versions, browsers_path: browsers, finished_at: new Date().toISOString() }, null, 2)}\n`);
    say('ready');
  } catch (e) {
    writeFileSync(at('failed.json'), `${JSON.stringify({ step, code: e.code ?? 1, log }, null, 2)}\n`);
    say(`failed at ${step}: ${e.message}`);
  } finally {
    rmSync(at('setup.lock'), { force: true });
  }
}

try {
  if (!data) {
    // Not run by Claude Code as a plugin hook: nothing to install into.
  } else if (args.includes('--worker')) {
    install();
  } else if (!upToDate() && !installing()) {
    if (foreground || process.env.RANKAI_SETUP_DETACH === '0') {
      install();
    } else {
      mkdirSync(data, { recursive: true });
      const child = spawn(process.execPath, [self, '--worker'], { detached: true, stdio: 'ignore', windowsHide: true, env: process.env });
      // Hold the lock for the worker until it writes its own PID, so a second session does not start another one.
      if (child.pid) writeFileSync(at('setup.lock'), String(child.pid));
      child.unref();
    }
  }
} catch {
  // The hook must never break a session.
}
process.exit(0);
