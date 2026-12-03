// Playwright smoke test: plays every Training lab and a full Solo Game cycle, answering from the bank.
// Usage: node tools/e2e.js [shotsDir]   (wrong=1 also answers each first try wrongly)
const { chromium, devices } = require('playwright');
const path = require('path');
const shots = process.argv[2];
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext(shots ? { ...devices['iPhone 15'] } : {});
  const p = await ctx.newPage(); const errs = [];
  p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error' && !/fonts|ERR_/.test(m.text())) errs.push(m.text()); });
  await p.goto('file://' + path.resolve(__dirname, '../index.html'));
  async function solveStep(wrongFirst) {
    await p.waitForTimeout(470);
    const info = await p.evaluate(() => { const it = ITEM[S.queue[S.qi]], st = it.steps[S.step]; return { t: st.t, key: st.key, blocks: st.blocks, wrong: st.wrong }; });
    if (wrongFirst && info.t === 'mc') { await p.locator('#stage .o', { hasText: info.wrong[0] }).first().click(); }
    if (info.t === 'exit') await p.click(`#stage .o[data-k="${info.key}"]`);
    else if (info.t === 'mc') { const bs = p.locator('#stage .o'); const n = await bs.count(); for (let i = 0; i < n; i++) if ((await bs.nth(i).textContent()) === info.key) { await bs.nth(i).click(); break; } }
    else if (info.t === 'tap') await p.click(`#stage .w[data-i="${info.key[0]}"]`);
    else if (info.t === 'order') { for (let i = 0; i < info.blocks.length; i++) await p.click(`#pool .bk[data-i="${i}"]`); await p.click('#checkBtn'); }
    const ok = await p.locator('#fbox .fb').first().getAttribute('class');
    if (!/fb pop|fb  pop/.test(ok) && !wrongFirst) throw new Error('not correct: ' + JSON.stringify(info) + ' ' + ok);
    await p.click('#nextBtn');
  }
  // training
  await p.click('#goTrain');
  const labs = await p.evaluate(() => LABS.map(l => l.id));
  let n = 0;
  for (const l of labs) {
    await p.click(`#labGrid .tile[data-l="${l}"]`);
    if (shots) await p.screenshot({ path: `${shots}/train-${l}.png` });
    while (await p.isVisible('#vPlay')) { await solveStep(false); n++; }
    await p.click('#doneHome');
  }
  const prog = await p.evaluate(() => LABS.map(l => l.id + ':' + Object.keys(PROG[l.id] || {}).length).join(' '));
  console.log('training steps', n, prog);
  if (shots) { await p.evaluate(() => window.scrollTo(0, 0)); await p.screenshot({ path: `${shots}/home-labs.png` }); }
  // solo game
  await p.evaluate(() => home()); await p.click('#goSolo'); await p.fill('#name', 'Tester'); await p.click('#joinBtn');
  let m = 0; while (await p.isVisible('#vPlay')) { await solveStep(false); m++; }
  const sc = await p.evaluate(() => [S.score, S.asked, S.first, S.cases]);
  console.log('solo steps', m, 'score/asked/first/cases', sc.join('/'));
  // wrong-first run of one cycle portion
  await p.click('#moreBtn'); for (let i = 0; i < 20; i++) await solveStep(true);
  console.log('after wrong-first 20:', await p.evaluate(() => [S.score, S.streak].join('/')));
  console.log(errs.length ? 'ERRORS:\n' + errs.join('\n') : 'no page errors');
  await b.close();
})().catch(e => { console.error('FAIL', e.message); process.exit(1); });
