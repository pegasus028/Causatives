# Causative Lab · English 4 Unit 6

Who really did it? Labs and games for the causative passive (have / get + thing + V3), contrasted with the active, the perfect tenses (have + V3), the passive (be + V3) and the passive perfect (have been + V3). Built from the deck "E4-U6 Grammar - Who really did it? (Ploy style v3)".

- Student app: https://pegasus028.github.io/Causatives/ (Training per lab, Solo Game, Class Game). Direct link to one lab: `?lab=tree|v3|build|time|twin|ask|form`.
- Teacher board: https://pegasus028.github.io/Causatives/leaderboard.html (Start Round, Stop & Show Podium, music, Reset), copied from Investigative Reporter.
- Files: `index.html` (app), `data.js` (88 items in 7 labs; schema in its header), `config.js` (`window.API_URL`), `leaderboard.html`, `apps-script/Code.gs` (same contract as Investigative Reporter), `tools/e2e.js` (plays every lab and a Solo cycle).
- Backend: Apps Script project "Causative Lab backend" (id `1ldexUVjwrueBk7DBdUAEnkTVaXmc34IMqeLskgLZMNUTPeqHeGCf_SxD`), web app Version 1 (3 Dec 2026), Execute as Me, Anyone. Scores in Script Properties. The class list is a private `Roster.gs` in that project (not in this repo): the Investigative Reporter roster + `28 Midnight` + Guest#1–3.
- Scoring: first try 10, second try 5, wrong twice 0 (answer shown), +5 when every step of a two-step question is right first time. Bump `?v=` on `data.js` / `config.js` when they change.
- Tests: `NODE_PATH=$(npm root -g) node tools/e2e.js [shotsDir]`.
