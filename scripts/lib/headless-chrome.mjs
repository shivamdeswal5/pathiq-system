// A headless Chrome for the scripts that make the website's film and pictures. It keeps its profile in a new folder and removes it.
import { spawn } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

export const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export async function openChrome(flags = []) {
  const profile = mkdtempSync(join(tmpdir(), 'website-chrome-'));
  const chrome = spawn('google-chrome', ['--headless=new', '--remote-debugging-port=0', '--no-first-run', '--hide-scrollbars', `--user-data-dir=${profile}`, ...flags, 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
  const debuggerUrl = await new Promise((resolve) => { let text = ''; chrome.stderr.on('data', (part) => { const url = /ws:\/\/\S+/.exec((text += part)); if (url) resolve(new URL(url[0])); }); });
  const page = (await (await fetch(`http://${debuggerUrl.host}/json`)).json()).find(({ type }) => type === 'page');
  const socket = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((resolve) => (socket.onopen = resolve));

  const waiting = new Map();
  let lastId = 0;
  socket.onmessage = ({ data }) => {
    const { id, result, error } = JSON.parse(data);
    const answer = waiting.get(id);
    if (!answer) return; // an event, not an answer
    waiting.delete(id);
    if (error) answer.reject(new Error(error.message)); else answer.resolve(result);
  };
  const send = (method, params = {}) => new Promise((resolve, reject) => { waiting.set(++lastId, { resolve, reject }); socket.send(JSON.stringify({ id: lastId, method, params })); });

  /** Runs code in the page and gives back its value. */
  const run = async (expression) => {
    const { result, exceptionDetails } = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
    if (exceptionDetails) throw new Error(exceptionDetails.exception.description);
    return result.value;
  };

  /** Asks until the condition holds. While a page opens, asking itself fails, so that counts as "not yet". */
  const until = async (condition, what = condition) => {
    for (let tries = 0; tries < 200; tries++) {
      if (await run(condition).catch(() => false)) return;
      await wait(100);
    }
    throw new Error(`Waited 20 seconds for: ${what}`);
  };

  const close = async () => {
    socket.send(JSON.stringify({ id: ++lastId, method: 'Browser.close' }));
    await new Promise((resolve) => chrome.once('exit', resolve));
    rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
  };
  return { send, run, until, close };
}
