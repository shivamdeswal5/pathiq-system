// Takes the website's pictures of the real app, and its sample report, from the demo lab in the LOCAL stack.
// The demo lab carries a real lab's name and address. They are replaced by made-up ones while the pictures are taken, and then put back.
// Usage (repo root): scripts/start-local-demo.sh, and beside it: node scripts/take-website-pictures.mjs
import { execFileSync } from 'node:child_process';
import { mkdtempSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { openChrome, wait } from './lib/headless-chrome.mjs';

const root = join(import.meta.dirname, '..');
const images = join(root, 'labOS-web/src/images');
// The app under the website's own name, so the QR code on the sample report leads there. next.config.ts sends it on to /sample-report.
const APP = 'http://www.pathiq.in';
const FLAGS = ['--host-resolver-rules=MAP www.pathiq.in 127.0.0.1:3001', '--disable-features=HttpsUpgrades', `--unsafely-treat-insecure-origin-as-secure=${APP}`];

const sql = (text) => execFileSync('docker', ['exec', 'supabase_db_labos', 'psql', '-U', 'postgres', '-v', 'ON_ERROR_STOP=1', '-qAtc', text], { encoding: 'utf8' }).trim();

/** The columns that change for the pictures. Their real values wait in the schema `before_pictures`. */
const CHANGED = { labs: ['name', 'address', 'phone_numbers'], profiles: ['full_name'], referring_doctors: ['name', 'clinic'], collection_requests: ['address'], expenses: ['amount'] };

function putBack() {
  if (!sql(`SELECT to_regnamespace('before_pictures')`)) return;
  const updates = Object.entries(CHANGED).map(([table, columns]) => `UPDATE ${table} t SET ${columns.map((column) => `${column} = b.${column}`)} FROM before_pictures.${table} b WHERE b.id = t.id;`);
  sql(`BEGIN; ${updates.join(' ')} SET LOCAL client_min_messages = warning; DROP SCHEMA before_pictures CASCADE; COMMIT;`);
}

function useMadeUpNames() {
  sql(`BEGIN;
    CREATE SCHEMA before_pictures;
    ${Object.keys(CHANGED).map((table) => `CREATE TABLE before_pictures.${table} AS TABLE ${table};`).join(' ')}
    UPDATE labs SET name = 'Morning Street Laboratory', address = '12 Morning Street', phone_numbers = '{+91 00000 00000}';
    UPDATE profiles SET full_name = 'Dr. Meera Nair';
    UPDATE referring_doctors d SET name = n.name, clinic = 'Morning Street Clinic'
      FROM (SELECT id, (ARRAY['Dr. Samuel Rao', 'Dr. Anita Bose', 'Dr. Peter Lama'])[row_number() OVER (ORDER BY id)] AS name FROM referring_doctors) n WHERE n.id = d.id;
    UPDATE collection_requests SET address = CASE WHEN address LIKE '%Demo Street%' THEN replace(address, 'Demo Street, Barara', 'River Road') ELSE 'House 4, River Road' END;
    UPDATE expenses SET amount = amount / 10;
    COMMIT;`);
}

const reportOf = (patient) => sql(`SELECT r.id || ' ' || r.share_token FROM reports r JOIN patients p ON p.id = r.patient_id WHERE p.name = '${patient}' ORDER BY r.created_at DESC LIMIT 1`).split(' ');

putBack(); // if an earlier run was cut off
useMadeUpNames();
const { send, run, until, close } = await openChrome(FLAGS);
try {
  const look = (width, height, scale, mobile = false) => send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: scale, mobile });
  const open = async (path, words) => {
    await send('Page.navigate', { url: `${APP}${path}` });
    await until(`location.pathname === ${JSON.stringify(path)} && document.body.innerText.includes(${JSON.stringify(words)})`, `${words} on ${path}`);
    await wait(1200); // the numbers and bars move into place
  };
  const picture = async (name) => writeFileSync(join(images, `${name}.webp`), Buffer.from((await send('Page.captureScreenshot', { format: 'webp', quality: 86 })).data, 'base64'));
  const type = async (field, text) => { await run(`document.querySelector('${field}').focus()`); await send('Input.insertText', { text }); };
  const choose = (field, label) => run(`(() => { const list = document.querySelector('${field}'); list.selectedIndex = [...list.options].findIndex(({ text }) => text.startsWith('${label}')); list.dispatchEvent(new Event('change', { bubbles: true })); })()`);
  const takeAway = (words) => run(`[...document.querySelectorAll('button')].find((element) => element.innerText.includes(${JSON.stringify(words)})).remove()`);
  const clickOn = (tag, words) => run(`[...document.querySelectorAll('${tag}')].find((element) => element.innerText.includes(${JSON.stringify(words)})).click()`);

  await look(1440, 900, 1.5);
  await send('Page.navigate', { url: `${APP}/login` });
  await until(`document.querySelector('input[type=password]')`);
  await wait(500);
  // The demo owner, from create-local-demo-login.py. The password protects made-up data.
  await type('input[type=email]', 'demo-owner@labos.test');
  await type('input[type=password]', 'local-demo-only-1');
  await run(`document.querySelector('button[type=submit]').click()`);
  await until(`location.pathname === '/'`, 'the sign-in');

  await open('/', 'Mohan Lal');
  await picture('today');

  await open('/billing', 'Cash drawer');
  await picture('billing');

  await open('/collections', 'Shanti Devi');
  await clickOn('main a, main button', 'Shanti Devi');
  await wait(1200);
  await picture('home-visits');

  await look(1440, 1040, 1.5);
  await open(`/reports/${reportOf('Mohan Lal')[0]}/entry`, 'Hemoglobin');
  // The website does not promise AI, so its pictures do not show it.
  await takeAway('Draft with AI');
  await picture('results');

  await open('/reports/new', 'Lipid Profile');
  await type('input[name=name]', 'Amina Bello');
  await type('input[name=phone]', '99999 00042');
  await type('input[name=age]', '29');
  await choose('select[name=sex]', 'Female');
  await choose('select[name=refByDoctorId]', 'Dr. Anita Bose');
  await clickOn('label', 'Complete Blood Count');
  await clickOn('label', 'Blood Glucose');
  await wait(800);
  await run(`document.activeElement.blur(); scrollTo({ top: 0, behavior: 'instant' })`);
  await wait(300);
  await picture('new-sample');

  const [reportId, shareToken] = reportOf('Grace Okafor');
  await open(`/reports/${reportId}/preview`, 'Morning Street Laboratory');
  const pdf = join(root, 'labOS-web/public/sample-report.pdf');
  writeFileSync(pdf, Buffer.from((await send('Page.printToPDF', { printBackground: true, preferCSSPageSize: true })).data, 'base64'));
  const folder = mkdtempSync(join(tmpdir(), 'website-pictures-'));
  execFileSync('pdftoppm', ['-r', '170', '-png', '-singlefile', pdf, join(folder, 'page')]);
  renameSync(join(folder, 'page.png'), join(images, 'report-paper.png'));
  rmSync(folder, { recursive: true });

  await look(390, 780, 2, true);
  await open(`/v/${shareToken}`, 'Grace Okafor');
  await picture('report-phone');
} finally {
  await close();
  putBack();
}
