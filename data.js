/* Causative Lab — item bank (English 4 · Unit 6 · "Who really did it?" · the causative passive)
   Built 2–3 Dec 2026 from the deck "E4-U6 Grammar - Who really did it? (Ploy style v3)".
   Seven labs. Each item has steps:
     mc     {q, key, wrong:[3]}            four options, one key; the app places the key with a balanced deck
     exit   {q, key}                       the four exits of the "Who really did it?" tree (fixed order)
     tap    {q, words:[...], key:[i]}      tap a word in the sentence (index into words)
     order  {q, blocks:[...], alt?, trap?} tap blocks into the right order; blocks are listed in the key order
   why = feedback after the step (shown right or wrong); hint = shown after a first wrong try.
   Rules kept: one defensible key; no V3 that is also an adjective (clean, open, dry, empty) as a key or distractor;
   V3s that differ from V1 (not cut/put); no "to be" after is/have; girls' names only (SW is all-girls). */

window.LABS = [
  { id: 'tree',  icon: '🌳', name: 'Who did it?',          short: 'Tree',     blurb: 'Follow the tree: active, plain passive or causative passive (arranged or bad experience)?' },
  { id: 'v3',    icon: '🔎', name: 'V3 spotter',           short: 'V3',       blurb: 'Find the V3, then look one step left. What sits just before it?' },
  { id: 'build', icon: '🥪', name: 'Sandwich builder',     short: 'Builder',  blurb: 'Read what happened. Tap the blocks into the right order: the thing goes in the middle.' },
  { id: 'time',  icon: '⏳', name: 'Time machine',         short: 'Time',     blurb: 'The time goes on have. The V3 never changes.' },
  { id: 'twin',  icon: '👯', name: 'Twin trap',            short: 'Twins',    blurb: 'had made it or had it made? Same words, different order, different meaning.' },
  { id: 'ask',   icon: '❓', name: 'Questions & two haves', short: 'Questions', blurb: 'Questions and negatives: helper have or main-verb have?' },
  { id: 'form',  icon: '🛠️', name: 'Form fixer',           short: 'Forms',    blurb: 'be + V3, have + V3, have + thing + V3: choose the form that fits.' }
];

window.EXITS = [
  { k: 'active',  label: 'ACTIVE', sub: 'the subject did it' },
  { k: 'passive', label: 'PLAIN PASSIVE', sub: 'be + V3: the subject received it' },
  { k: 'arr',     label: 'CAUSATIVE PASSIVE', sub: 'arranged: someone did it for her' },
  { k: 'bad',     label: 'CAUSATIVE PASSIVE', sub: 'bad experience: it happened to her' }
];

window.ITEMS = [
/* ---------- 1 Who did it? (the tree) ---------- */
{ id: 'T1', lab: 'tree', sent: 'Ploy has painted her nails.', steps: [{ t: 'exit', key: 'active',
  why: 'has + painted side by side = one tense (present perfect). Ploy did the painting herself.' }] },
{ id: 'T2', lab: 'tree', sent: 'Ploy has her nails painted every month.', steps: [{ t: 'exit', key: 'arr',
  why: 'has + her nails + painted: the thing sits in the middle. Someone else paints them; Ploy arranges it (a habit).' }] },
{ id: 'T3', lab: 'tree', sent: 'Ploy is having her nails painted right now.', steps: [{ t: 'exit', key: 'arr',
  why: 'is having + her nails + painted: someone is painting them for her now. She arranged it.' }] },
{ id: 'T4', lab: 'tree', sent: 'Fah had her phone stolen on the night bus.', steps: [{ t: 'exit', key: 'bad',
  why: 'had + her phone + stolen. A thief took it. Fah did not arrange it: it happened to her.' }] },
{ id: 'T5', lab: 'tree', sent: 'The lobby was repainted last month.', steps: [{ t: 'exit', key: 'passive',
  why: 'was + repainted = be + V3. The lobby received the action. The painters are not named.' }] },
{ id: 'T6', lab: 'tree', sent: 'The hotel lobby has been repainted.', steps: [{ t: 'exit', key: 'passive',
  why: 'has been + repainted: have gives the time, been + V3 is the passive. The lobby received the action.' }] },
{ id: 'T7', lab: 'tree', sent: 'Our host had the lobby repainted.', steps: [{ t: 'exit', key: 'arr',
  why: 'had + the lobby + repainted. The host arranged it; the painters did the job.' }] },
{ id: 'T8', lab: 'tree', sent: 'Pim had made her festival dress before the festival started.', steps: [{ t: 'exit', key: 'active', hint: 'Is anything between had and made? Look where "her festival dress" sits.',
  why: 'had + made side by side = past perfect. Pim sewed the dress herself, before the festival.' }] },
{ id: 'T9', lab: 'tree', sent: 'Pim had her festival dress made.', steps: [{ t: 'exit', key: 'arr',
  why: 'had + her festival dress + made: the thing is in the middle, so a tailor made it. Pim arranged it.' }] },
{ id: 'T10', lab: 'tree', sent: 'Mint had her bicycle damaged in the school car park.', steps: [{ t: 'exit', key: 'bad',
  why: 'had + her bicycle + damaged. Nobody arranges for their own bike to be damaged: someone or something damaged it, and it happened to her.' }] },
{ id: 'T11', lab: 'tree', sent: 'Five stars. We only had our suitcases damaged twice.', steps: [{ t: 'exit', key: 'bad',
  why: 'Sarcasm! had + our suitcases + damaged. They did not arrange it: a bad experience. The grammar is the same.' }] },
{ id: 'T12', lab: 'tree', sent: 'Nana got her hair dyed at the mall.', steps: [{ t: 'exit', key: 'arr',
  why: 'got + her hair + dyed = the informal causative passive. A hairdresser dyed it; Nana paid for it.' }] },
{ id: 'T13', lab: 'tree', sent: 'Bow repaired her laptop screen with help from a YouTube video.', steps: [{ t: 'exit', key: 'active',
  why: 'repaired + her laptop screen: Bow did the job herself (the video only showed her how). Simple active.' }] },
{ id: 'T14', lab: 'tree', sent: 'The lift was checked by an engineer.', steps: [{ t: 'exit', key: 'passive',
  why: 'was + checked = be + V3. The lift received the action. by + an engineer is added because the doer matters for safety.' }] },
{ id: 'T15', lab: 'tree', sent: 'Lily has had her passport stolen twice.', steps: [{ t: 'exit', key: 'bad', hint: 'Two haves! has = the time. Then look: had + her passport + stolen. Where is the thing?',
  why: 'has (the time: present perfect) + had her passport stolen (causative passive). A thief took it: a bad experience.' }] },
{ id: 'T16', lab: 'tree', sent: 'Prai will have her teeth checked tomorrow.', steps: [{ t: 'exit', key: 'arr',
  why: 'will have + her teeth + checked. A dentist will check them; Prai has made the appointment.' }] },

{ id: 'T17', lab: 'tree', sent: 'Nana has dyed her hair three times this year.', steps: [{ t: 'exit', key: 'active',
  why: 'has + dyed side by side = present perfect. Nana dyed it herself; her hair comes after.' }] },
{ id: 'T18', lab: 'tree', sent: 'Prai will have checked her answers by the end of the test.', steps: [{ t: 'exit', key: 'active', hint: 'will have + checked side by side, with nothing in between. Who checks the answers?',
  why: 'will have + checked side by side = future perfect. Prai checks them herself. Compare: Prai will have her teeth checked (a dentist does it).' }] },

/* ---------- 2 V3 spotter ---------- */
{ id: 'V1', lab: 'v3', steps: [
  { t: 'tap', q: 'Tap the V3 that tells you what happened to the nails (not been).', words: ['Her', 'nails', 'have', 'been', 'painted.'], key: [4], why: 'painted is the V3 of the action. (been is also a V3, of be: it is the passive helper.)' },
  { t: 'mc', q: 'What sits just before the V3?', key: 'been → PASSIVE: the nails got painted', wrong: ['have → PERFECT TENSE: she did it herself', 'have + a thing → CAUSATIVE PASSIVE', 'nothing → the V3 is the main verb'],
    why: 'been is a form of be. be + V3 = passive. have only gives the time (present perfect).' }] },
{ id: 'V2', lab: 'v3', steps: [
  { t: 'tap', q: 'Tap the V3.', words: ['She', 'has', 'painted', 'her', 'nails.'], key: [2], why: 'painted is the V3.' },
  { t: 'mc', q: 'What sits just before the V3?', key: 'has → PERFECT TENSE: she did it herself', wrong: ['has → PASSIVE: the nails got painted', 'has + a thing → CAUSATIVE PASSIVE', 'been → PASSIVE: the nails got painted'],
    why: 'has + V3 side by side = a tense. She did the painting. The thing (her nails) comes after.' }] },
{ id: 'V3', lab: 'v3', steps: [
  { t: 'tap', q: 'Tap the V3.', words: ['She', 'has', 'her', 'nails', 'painted.'], key: [4], why: 'painted is the V3, at the end.' },
  { t: 'mc', q: 'What sits just before the V3?', key: 'has + a thing → CAUSATIVE PASSIVE', wrong: ['has → PERFECT TENSE: she did it herself', 'is / was / been → PASSIVE', 'nothing → the V3 is the main verb'],
    why: 'has + her nails + painted: the thing sits between have and the V3. Someone else painted them.' }] },
{ id: 'V4', lab: 'v3', steps: [
  { t: 'tap', q: 'Tap the V3.', words: ['The', 'room', 'was', 'cleaned', 'before', 'lunch.'], key: [3], why: 'cleaned is the V3.' },
  { t: 'mc', q: 'What sits just before the V3?', key: 'was → PASSIVE: the room got cleaned', wrong: ['had → PERFECT TENSE: she did it herself', 'have + a thing → CAUSATIVE PASSIVE', 'nothing → the V3 is the main verb'],
    why: 'was + cleaned = be + V3. The room received the action.' }] },
{ id: 'V5', lab: 'v3', steps: [
  { t: 'tap', q: 'Tap the V3.', words: ['Ploy', 'had', 'cleaned', 'the', 'room', 'before', 'lunch.'], key: [2], why: 'cleaned is the V3.' },
  { t: 'mc', q: 'What sits just before the V3?', key: 'had → PERFECT TENSE: Ploy did it herself', wrong: ['had + a thing → CAUSATIVE PASSIVE', 'was → PASSIVE: the room got cleaned', 'been → PASSIVE: the room got cleaned'],
    why: 'had + cleaned side by side = past perfect. Ploy cleaned the room herself.' }] },
{ id: 'V6', lab: 'v3', steps: [
  { t: 'tap', q: 'Tap the V3.', words: ['Our', 'host', 'had', 'the', 'lobby', 'repainted.'], key: [5], why: 'repainted is the V3.' },
  { t: 'mc', q: 'What sits just before the V3?', key: 'had + a thing → CAUSATIVE PASSIVE', wrong: ['had → PERFECT TENSE: she did it herself', 'was → PASSIVE: the lobby got repainted', 'nothing → the V3 is the main verb'],
    why: 'had + the lobby + repainted: the thing in the middle. The host arranged it; painters did it.' }] },
{ id: 'V7', lab: 'v3', steps: [
  { t: 'tap', q: 'Tap the V3.', words: ['Mint', 'should', 'have', 'her', 'suitcase', 'wheel', 'fixed.'], key: [6], why: 'fixed is the V3.' },
  { t: 'mc', q: 'What sits just before the V3?', key: 'have + a thing → CAUSATIVE PASSIVE', wrong: ['should have + V3 → MODAL PERFECT: a past mistake', 'be → PASSIVE: the wheel got fixed', 'nothing → the V3 is the main verb'],
    why: 'should have + her suitcase wheel + fixed. A repair shop should fix it. should have here = modal + have, not a tense.' }] },
{ id: 'V8', lab: 'v3', steps: [
  { t: 'tap', q: 'Tap the V3.', words: ['The', 'hotel', 'has', 'upgraded', 'the', 'pool.'], key: [3], why: 'upgraded is the V3.' },
  { t: 'mc', q: 'What sits just before the V3?', key: 'has → PERFECT TENSE: the hotel did it', wrong: ['has + a thing → CAUSATIVE PASSIVE', 'been → PASSIVE: the pool got upgraded', 'is → PASSIVE: the pool got upgraded'],
    why: 'has + upgraded side by side = present perfect, active. The pool (the thing) comes after. In grammar, the hotel is the doer. To show that workers did it for the hotel, say: The hotel has had the pool upgraded.' }] },
{ id: 'V9', lab: 'v3', steps: [
  { t: 'tap', q: 'Tap the V3.', words: ['The', 'amenities', '(facilities)', 'are', 'being', 'upgraded', 'this', 'week.'], key: [5], why: 'upgraded is the V3.' },
  { t: 'mc', q: 'What sits just before the V3?', key: 'being → PASSIVE: the amenities are getting upgraded', wrong: ['are → PERFECT TENSE: they did it', 'are + a thing → CAUSATIVE PASSIVE', 'nothing → the V3 is the main verb'],
    why: 'are being + upgraded = be + V3, happening now. The amenities receive the action.' }] },
{ id: 'V10', lab: 'v3', steps: [
  { t: 'tap', q: 'Tap the V3.', words: ['Bow', 'is', 'having', 'a', 'new', 'dress', 'made.'], key: [6], why: 'made is the V3.' },
  { t: 'mc', q: 'What sits just before the V3?', key: 'having + a thing → CAUSATIVE PASSIVE', wrong: ['is → PASSIVE: the dress got made', 'having → PERFECT TENSE: she did it', 'nothing → the V3 is the main verb'],
    why: 'is having + a new dress + made: a tailor is making it for Bow (now or around now).' }] },
{ id: 'V11', lab: 'v3', steps: [
  { t: 'tap', q: 'Tap the V3.', words: ['Bow', 'had', 'her', 'laptop', 'stolen', 'at', 'the', 'airport.'], key: [4], why: 'stolen is the V3 (steal – stole – stolen).' },
  { t: 'mc', q: 'What sits just before the V3?', key: 'had + a thing → CAUSATIVE PASSIVE', wrong: ['had → PERFECT TENSE: she did it herself', 'was → PASSIVE: the laptop got stolen', 'nothing → the V3 is the main verb'],
    why: 'had + her laptop + stolen. A thief took it: the bad-experience meaning.' }] },

/* ---------- 3 Sandwich builder (word order) ---------- */
{ id: 'B1', lab: 'build', ctx: 'A tailor made Pim\'s festival dress. Pim paid her.', steps: [
  { t: 'order', q: 'Build the sentence: a tailor did the job.', blocks: ['Pim', 'had', 'her festival dress', 'made.'],
    trap: [['Pim', 'had', 'made', 'her festival dress']], trapMsg: 'had made her festival dress = past perfect: Pim sewed it herself. A tailor did it, so the dress goes in the middle.', why: 'had + her festival dress + made: the thing goes in the middle, so someone else made it.' }] },
{ id: 'B2', lab: 'build', ctx: 'Look at Ploy\'s nails! She did them on her own. Nobody helped.', steps: [
  { t: 'order', q: 'Build the sentence: Ploy did it herself.', blocks: ['Ploy', 'has', 'painted', 'her nails.'],
    trap: [['Ploy', 'has', 'her nails', 'painted']], trapMsg: 'has her nails painted = someone else paints them. Ploy did it herself, so has + painted sit side by side.',
    why: 'has + painted side by side = present perfect. Ploy did it herself; her nails come after.' }] },
{ id: 'B3', lab: 'build', ctx: 'Every month a beautician paints Nana\'s nails. Nana pays for it.', steps: [
  { t: 'order', q: 'Build the sentence: a habit, someone else does it.', blocks: ['Nana', 'has', 'her nails', 'painted', 'every month.'],
    trap: [['Nana', 'has', 'painted', 'her nails', 'every month']], trapMsg: 'has painted her nails = Nana paints them herself. The beautician does it, so her nails go in the middle.', why: 'has + her nails + painted: present simple on have = a habit. The beautician does it.' }] },
{ id: 'B4', lab: 'build', ctx: 'Right now a repair shop is fixing Mint\'s suitcase wheel.', steps: [
  { t: 'order', q: 'Build the sentence: it is happening now.', blocks: ['Mint', 'is having', 'her suitcase wheel', 'fixed', 'right now.'],
    trap: [['Mint', 'is having', 'fixed', 'her suitcase wheel', 'right now']], trapMsg: 'is having + V3 side by side is not a tense. The thing must sit between having and the V3.', why: 'is having (now) + her suitcase wheel + fixed. The time goes on have; fixed never changes.' }] },
{ id: 'B5', lab: 'build', ctx: 'A thief stole Fah\'s phone on the night bus.', steps: [
  { t: 'order', q: 'Build the sentence: a bad experience.', blocks: ['Fah', 'had', 'her phone', 'stolen', 'on the night bus.'],
    trap: [['Fah', 'had', 'stolen', 'her phone', 'on the night bus']], trapMsg: 'had stolen her phone = Fah stole it herself! The phone must go in the middle.',
    why: 'had + her phone + stolen: same form as "arranged", but here it happened to her.' }] },
{ id: 'B6', lab: 'build', ctx: 'Someone repainted the hotel lobby last month. We don\'t know who.', steps: [
  { t: 'order', q: 'Build the sentence: the lobby is the subject.', blocks: ['The lobby', 'was', 'repainted', 'last month.'],
    why: 'The lobby received the action: be + V3 = plain passive. The painters are not named.' }] },
{ id: 'B7', lab: 'build', ctx: 'Tomorrow a photographer will take our class photo. We booked her.', steps: [
  { t: 'order', q: 'Build the sentence: a future plan.', blocks: ['We', 'will have', 'our class photo', 'taken', 'tomorrow.'],
    trap: [['We', 'will have', 'taken', 'our class photo', 'tomorrow']], trapMsg: 'will have taken our class photo = future perfect (by tomorrow): we take it ourselves. The photo goes in the middle.',
    why: 'will have + our class photo + taken. The photographer takes it; we arranged it.' }] },
{ id: 'B8', lab: 'build', ctx: 'You want to know: did Bow pay someone to make that dress?', steps: [
  { t: 'order', q: 'Build the question.', blocks: ['Did', 'Bow', 'have', 'that dress', 'made?'],
    why: 'Simple past question: Did + subject + have (base form) + thing + V3. The V3 stays made.' }] },
{ id: 'B9', lab: 'build', ctx: 'Answer: No. Bow made it herself, so a tailor did NOT make it.', steps: [
  { t: 'order', q: 'Build the negative answer.', blocks: ['No, she', 'didn\'t', 'have', 'it', 'made.'],
    why: 'didn\'t + have + it + made. Not "hadn\'t it made": simple tenses use do / does / did.' }] },
{ id: 'B10', lab: 'build', ctx: 'This week workers are upgrading the hotel pool. The hotel arranged it.', steps: [
  { t: 'order', q: 'Build the sentence from the hotel notice.', blocks: ['The hotel', 'is having', 'the pool', 'upgraded', 'this week.'],
    trap: [['The hotel', 'is having', 'upgraded', 'the pool', 'this week']], trapMsg: 'is having + V3 side by side is not a tense. The thing must sit between having and the V3.', why: 'is having + the pool + upgraded. The hotel staff did not do the work: they arranged it.' }] },
{ id: 'B11', lab: 'build', ctx: 'An engineer has checked the lift. The lift is the topic.', steps: [
  { t: 'order', q: 'Build the passive (perfect).', blocks: ['The lift', 'has', 'been', 'checked', 'by an engineer.'],
    why: 'has (the time) + been + checked (be + V3) = passive perfect. by + an engineer: the doer matters for safety.' }] },
{ id: 'B12', lab: 'build', ctx: 'You tell a friend, casually: a salon did your nails yesterday.', steps: [
  { t: 'order', q: 'Build the informal sentence with get.', blocks: ['I', 'got', 'my nails', 'done', 'yesterday.'],
    why: 'got + my nails + done = informal causative passive, for services. In formal writing, use have.' }] },

/* ---------- 4 Time machine ---------- */
{ id: 'M1', lab: 'time', sent: 'Mint ____ her suitcase wheel fixed yesterday.', v3: 'fixed', steps: [
  { t: 'mc', q: 'Put the time on have.', key: 'had', wrong: ['is having', 'has had', 'will have'], why: 'yesterday = finished past → had. The V3 fixed does not move.' },
  { t: 'mc', q: 'What does it mean?', key: 'One time in the past', wrong: ['A habit', 'Happening now', 'A future plan'], why: 'had her suitcase wheel fixed = arranged once, in the past.' }] },
{ id: 'M2', lab: 'time', sent: 'Look! Bow ____ her hair braided right now.', v3: 'braided', steps: [
  { t: 'mc', q: 'Put the time on have.', key: 'is having', wrong: ['had', 'has had', 'will have'], why: 'Look! … right now = present continuous → is having. braided stays braided.' },
  { t: 'mc', q: 'What does it mean?', key: 'Happening now', wrong: ['A habit', 'One time in the past', 'A future plan'], why: 'Someone is braiding Bow\'s hair at this moment.' }] },
{ id: 'M3', lab: 'time', sent: 'Tomorrow we ____ our class photo taken in the hall.', v3: 'taken', steps: [
  { t: 'mc', q: 'Put the time on have.', key: 'will have', wrong: ['had', 'has had', 'have had'], why: 'Tomorrow = future → will have. taken never changes.' },
  { t: 'mc', q: 'What does it mean?', key: 'A future plan', wrong: ['A habit', 'Happening now', 'One time in the past'], why: 'The photographer will take it tomorrow; we arranged it.' }] },
{ id: 'M4', lab: 'time', sent: 'Your suitcase wheel is broken, and we fly on Friday. You ____ it fixed before the trip.', v3: 'fixed', steps: [
  { t: 'mc', q: 'Choose the form of have.', key: 'should have', wrong: ['had', 'have had', 'were having'], why: 'Advice about the trip → should have (modal + have). It is not a tense.' },
  { t: 'mc', q: 'What does it mean?', key: 'Advice: a good idea', wrong: ['A habit', 'Happening now', 'One time in the past'], why: 'should = advice. A repair shop should fix it for you.' }] },
{ id: 'M5', lab: 'time', sent: 'Nana ____ her laptop repaired three times since September.', v3: 'repaired', steps: [
  { t: 'mc', hint: 'since = present perfect (has). Then the causative have: had. Two haves.', q: 'Put the time on have.', key: 'has had', wrong: ['had', 'is having', 'will have'], why: 'since September = up to now → present perfect: has had. Two haves: has = the time, had = the causative.' },
  { t: 'mc', q: 'What does it mean?', key: 'From September up to now', wrong: ['A future plan', 'Happening now', 'Only before another past event'], why: 'has had … since = present perfect: from September until now.' }] },
{ id: 'M6', lab: 'time', sent: 'Sorry, the pool is closed. The hotel ____ it cleaned at the moment.', v3: 'cleaned', steps: [
  { t: 'mc', q: 'Put the time on have.', key: 'is having', wrong: ['had', 'has had', 'will have'], why: 'at the moment = now → is having. cleaned stays cleaned.' },
  { t: 'mc', q: 'Who is cleaning the pool?', key: 'Cleaners the hotel arranged', wrong: ['The hotel manager herself', 'Nobody: it is a plan', 'The guests'], why: 'have + thing + V3: someone else does the job. The hotel arranged it.' }] },
{ id: 'M7', lab: 'time', sent: 'When I called, Mint ____ her eyebrows shaped, so she couldn\'t talk.', v3: 'shaped', steps: [
  { t: 'mc', q: 'Put the time on have.', key: 'was having', wrong: ['is having', 'has had', 'will have'], why: 'When I called (past) + in the middle of it → past continuous: was having.' },
  { t: 'mc', q: 'What does it mean?', key: 'In progress at a past moment', wrong: ['A habit', 'A future plan', 'From then up to now'], why: 'It was happening when I called, so she couldn\'t talk.' }] },
{ id: 'M8', lab: 'time', sent: 'Ploy ____ her nails painted every month.', v3: 'painted', steps: [
  { t: 'mc', q: 'Put the time on have.', key: 'has', wrong: ['had', 'is having', 'will have'], why: 'every month = a habit, now → present simple: has. (had would put the habit in the past; is having = only now.)' },
  { t: 'mc', q: 'What does it mean?', key: 'A habit', wrong: ['One time in the past', 'Happening now', 'A future plan'], why: 'has her nails painted every month = a regular service she arranges.' }] },
{ id: 'M9', lab: 'time', sent: 'Bow didn\'t ____ her dress made. She sewed it herself.', v3: 'made', steps: [
  { t: 'mc', q: 'Choose the form of have.', key: 'have', wrong: ['had', 'has', 'having'], why: 'After didn\'t, use the base form: didn\'t have. The time is already on did.' },
  { t: 'mc', q: 'Who made the dress?', key: 'Bow herself', wrong: ['A tailor', 'Her mother', 'Nobody knows'], why: 'She sewed it herself, so she did not have it made.' }] },

/* ---------- 5 Twin trap ---------- */
{ id: 'W1', lab: 'twin', steps: [
  { t: 'mc', q: 'A tailor made the dress for Pim. Which sentence says this?', key: 'Pim had her dress made.', wrong: ['Pim had made her dress.', 'Pim\'s dress had made.', 'Pim had her dress make.'],
    why: 'had + her dress + made: the thing in the middle, so a tailor did it.' },
  { t: 'mc', q: 'Pim sewed the dress herself, before the festival. Which sentence says this?', key: 'Pim had made her dress.', wrong: ['Pim had her dress made.', 'Pim had her dress making.', 'Pim was made her dress.'],
    why: 'had + made side by side = past perfect: she did it herself.' }] },
{ id: 'W2', lab: 'twin', steps: [
  { t: 'mc', q: 'Ploy straightened her own hair at home. Which sentence says this?', key: 'Ploy has straightened her hair.', wrong: ['Ploy has her hair straightened.', 'Ploy has her hair straighten.', 'Ploy was straightened her hair.'],
    why: 'has + straightened side by side = present perfect. Ploy did it herself.' },
  { t: 'mc', q: 'A hairdresser straightens Ploy\'s hair for her. Which sentence says this?', key: 'Ploy has her hair straightened.', wrong: ['Ploy has straightened her hair.', 'Ploy has her hair straightening.', 'Ploy is straightened her hair.'],
    why: 'has + her hair + straightened: the thing is in the middle, so someone else (a hairdresser) does it.' }] },
{ id: 'W3', lab: 'twin', steps: [
  { t: 'mc', q: 'Someone took Fah\'s phone. Which sentence says this?', key: 'Fah had her phone stolen.', wrong: ['Fah had stolen her phone.', 'Fah had her phone steal.', 'Fah was stolen her phone.'],
    why: 'had + her phone + stolen = a bad experience: it happened to her.' },
  { t: 'mc', q: 'What does "Fah had stolen Mai\'s phone" mean?', key: 'Fah took Mai\'s phone herself, earlier', wrong: ['A thief took Fah\'s phone', 'Fah paid someone to take it', 'Mai\'s phone is being taken now'],
    hint: 'had + stolen side by side: who did the stealing?',
    why: 'had + stolen side by side = past perfect: Fah did the stealing herself. Compare: Fah had her phone stolen (a thief took HER phone).' }] },
{ id: 'W4', lab: 'twin', steps: [
  { t: 'mc', q: 'Our host repainted the lobby herself, before we arrived. Which sentence says this?', key: 'Our host had repainted the lobby.', wrong: ['Our host had the lobby repainted.', 'Our host had the lobby repaint.', 'Our host was repainted the lobby.'],
    why: 'had + repainted side by side = past perfect: she did it herself, before we arrived.' },
  { t: 'mc', q: 'Our host paid painters to repaint the lobby. Which sentence says this?', key: 'Our host had the lobby repainted.', wrong: ['Our host had repainted the lobby.', 'Our host had the lobby repainting.', 'The lobby had our host repainted.'],
    why: 'The lobby is the meat in the sandwich: had + the lobby + repainted.' }] },
{ id: 'W5', lab: 'twin', steps: [
  { t: 'mc', q: 'Which sentence means the photographer took the photo?', key: 'We had our photo taken.', wrong: ['We had taken our photo.', 'We had our photo take.', 'Our photo had taken.'],
    why: 'had + our photo + taken: someone else took it.' },
  { t: 'mc', q: 'Which sentence means we took the photo ourselves (before the teacher arrived)?', key: 'We had taken our photo.', wrong: ['We had our photo taken.', 'We had our photo taking.', 'We were taken our photo.'],
    why: 'had + taken side by side = past perfect: we did it.' }] },
{ id: 'W6', lab: 'twin', steps: [
  { t: 'mc', q: 'Which sentence uses the PASSIVE perfect (the lift is the subject)?', key: 'The lift has been checked.', wrong: ['The lift has checked.', 'The lift has had checked.', 'The lift has being checked.'],
    why: 'has + been + checked: have gives the time, been + V3 is the passive.' },
  { t: 'mc', q: 'Which sentence uses the CAUSATIVE passive (the manager arranged it)?', key: 'The manager has had the lift checked.', wrong: ['The manager has checked the lift.', 'The manager has been checked the lift.', 'The manager has had the lift check.'],
    why: 'has (time) + had the lift checked (causative): an engineer checked it for her.' }] },

/* ---------- 6 Questions & two haves ---------- */
{ id: 'Q1', lab: 'ask', sent: 'Ploy has her nails painted every month.', steps: [
  { t: 'mc', q: 'Make the question.', key: 'Does Ploy have her nails painted every month?', wrong: ['Has Ploy her nails painted every month?', 'Does Ploy has her nails painted every month?', 'Is Ploy have her nails painted every month?'],
    why: 'Here have is a main verb, so the question needs does: Does Ploy have …? Not "Has Ploy her nails painted?": only helper have moves to the front.' }] },
{ id: 'Q2', lab: 'ask', sent: 'Ploy has painted her nails.', steps: [
  { t: 'mc', q: 'Make the question.', key: 'Has Ploy painted her nails?', wrong: ['Does Ploy have painted her nails?', 'Has Ploy her nails painted?', 'Did Ploy has painted her nails?'],
    why: 'Here has is a helper (present perfect), so it moves to the front: Has Ploy painted …?' }] },
{ id: 'Q3', lab: 'ask', sent: 'Bow had that dress made.', steps: [
  { t: 'mc', q: 'Make it negative.', key: 'Bow didn\'t have that dress made.', wrong: ['Bow hadn\'t that dress made.', 'Bow didn\'t had that dress made.', 'Bow didn\'t have that dress make.'],
    why: 'Simple past: didn\'t + have (base form) + thing + V3.' }] },
{ id: 'Q4', lab: 'ask', sent: 'She has had her nails painted.', steps: [
  { t: 'mc', q: 'Which word gives the time (present perfect)?', key: 'has', wrong: ['had', 'her nails', 'painted'], why: 'has = the helper that makes the tense.' },
  { t: 'mc', q: 'Which part is the causative passive?', key: 'had her nails painted', wrong: ['has had', 'has had her nails', 'She has'], why: 'had + her nails + painted = have + thing + V3. Both haves at once!' }] },
{ id: 'Q5', lab: 'ask', sent: 'Mint is having her suitcase wheel fixed.', steps: [
  { t: 'mc', q: 'Make the question.', key: 'Is Mint having her suitcase wheel fixed?', wrong: ['Does Mint having her suitcase wheel fixed?', 'Is Mint have her suitcase wheel fixed?', 'Has Mint having her suitcase wheel fixed?'],
    why: 'Not a simple tense: the helper is moves to the front. Is Mint having …?' }] },
{ id: 'Q6', lab: 'ask', sent: 'They will have the pool upgraded.', steps: [
  { t: 'mc', q: 'Make the question.', key: 'Will they have the pool upgraded?', wrong: ['Do they will have the pool upgraded?', 'Will they having the pool upgraded?', 'Have they will the pool upgraded?'],
    why: 'will is the helper: Will they have the pool upgraded?' }] },
{ id: 'Q7', lab: 'ask', steps: [
  { t: 'mc', q: 'Here "it" is the empty it of "It is raining". Which sentence does NOT work?', key: 'It had my nails done.', wrong: ['It has rained all day.', 'She has had her nails done.', 'I had my nails done.'],
    why: 'Perfect have is only a helper, so the empty "it" is fine: It has rained. Causative have is a main verb: its subject must be someone (a person, a hotel, a school) who can arrange things or have things happen to them. An empty "it" cannot.' }] },
{ id: 'Q8', lab: 'ask', sent: 'Lily has her essays checked by a tutor.', steps: [
  { t: 'mc', q: 'Make the negative.', key: 'Lily doesn\'t have her essays checked by a tutor.', wrong: ['Lily hasn\'t her essays checked by a tutor.', 'Lily doesn\'t has her essays checked by a tutor.', 'Lily isn\'t have her essays checked by a tutor.'],
    why: 'Main-verb have in the present simple: doesn\'t + have.' }] },

/* ---------- 7 Form fixer ---------- */
{ id: 'F1', lab: 'form', sent: 'Ploy had her eyebrows ____ at the mall.', hintVerb: 'shape', steps: [
  { t: 'mc', q: 'Choose the form.', key: 'shaped', wrong: ['shape', 'shaping', 'to shape'], why: 'have + thing + V3: shaped.' }] },
{ id: 'F2', lab: 'form', sent: 'Bow had her laptop ____ at the airport.', hintVerb: 'steal', steps: [
  { t: 'mc', q: 'Choose the form.', key: 'stolen', wrong: ['stole', 'stealing', 'steal'], why: 'steal – stole – stolen. After have + thing, use the V3: stolen.' }] },
{ id: 'F3', lab: 'form', sent: 'Nana is having her braces ____ right now.', hintVerb: 'tighten', steps: [
  { t: 'mc', q: 'Choose the form.', key: 'tightened', wrong: ['tighten', 'tightening', 'to tighten'], why: 'The time is on is having. The V3 never changes: tightened.' }] },
{ id: 'F4', lab: 'form', sent: 'Her nails have ____ painted.', steps: [
  { t: 'mc', q: 'Choose the missing word.', key: 'been', wrong: ['being', 'be', 'had'], why: 'have + been + V3 = passive perfect. The nails received the action.' }] },
{ id: 'F5', lab: 'form', sent: 'Our host ____ the lobby repainted last month.', steps: [
  { t: 'mc', q: 'Choose the missing word.', key: 'had', wrong: ['was', 'has been', 'did'], why: 'person + had + the lobby + repainted = causative passive (past).' }] },
{ id: 'F6', lab: 'form', sent: 'The lobby ____ repainted last month.', steps: [
  { t: 'mc', q: 'Choose the missing word.', key: 'was', wrong: ['had', 'has', 'did'], why: 'The lobby received the action: be + V3. last month = past → was.' }] },
{ id: 'F7', lab: 'form', sent: 'Pim ____ her festival dress herself before the festival started.', steps: [
  { t: 'mc', q: 'Choose the missing words.', key: 'had made', wrong: ['had', 'was made', 'had been made'], why: 'herself = she did it → had + made side by side (past perfect).' }] },
{ id: 'F8', lab: 'form', sent: 'Mint got her suitcase wheel ____ before the trip.', hintVerb: 'fix', steps: [
  { t: 'mc', q: 'Choose the form.', key: 'fixed', wrong: ['fix', 'fixes', 'fixing'], why: 'get + thing + V3 = the informal causative passive: got it fixed.' }] },
{ id: 'F9', lab: 'form', sent: 'Fah\'s phone ____ on the night bus.', steps: [
  { t: 'mc', q: 'Choose the missing words.', key: 'was stolen', wrong: ['had stolen', 'stole', 'had been stealing'], why: 'The phone is the subject and received the action: be + V3 = was stolen.' }] },
{ id: 'F10', lab: 'form', sent: 'We are having the classroom ____ this weekend.', hintVerb: 'repaint', steps: [
  { t: 'mc', q: 'Choose the form.', key: 'repainted', wrong: ['repaint', 'repainting', 'to repaint'], why: 'are having (a plan) + the classroom + repainted.' }] },
{ id: 'F11', lab: 'form', sent: 'The amenities (hotel facilities) ____ upgraded this week.', steps: [
  { t: 'mc', q: 'Choose the missing words.', key: 'are being', wrong: ['are having', 'have being', 'is being'], why: 'Passive, happening now: are being + V3. amenities = plural → are.' }] },
{ id: 'F12', lab: 'form', sent: 'Prai has ____ her passport renewed twice.', steps: [
  { t: 'mc', hint: 'Did the passport do anything, or did Prai arrange it? has + ___ + her passport + renewed.', q: 'Choose the missing word.', key: 'had', wrong: ['been', 'being', 'have'], why: 'has (time) + had + her passport + renewed: causative passive in the present perfect.' }] },
/* ---------- added after the Fable review (2 Dec 2026): side-by-side stress tests, modal/future twins, get, by + doer, wh-questions ---------- */
{ id: 'V12', lab: 'v3', steps: [
  { t: 'tap', q: 'Tap the V3.', words: ['Ploy', 'has', 'already', 'painted', 'her', 'nails.'], key: [3], why: 'painted is the V3.' },
  { t: 'mc', q: 'What sits between has and the V3?', key: 'already: a time word, not a thing → PERFECT TENSE', wrong: ['already: a thing → CAUSATIVE PASSIVE', 'been → PASSIVE: the nails got painted', 'her nails → CAUSATIVE PASSIVE'],
    why: 'Words like already, just and never can sit between has and the V3. It is still has + painted: Ploy did it herself. Her nails come after.' }] },
{ id: 'V13', lab: 'v3', steps: [
  { t: 'tap', q: 'Tap the V3.', words: ['Has', 'Ploy', 'painted', 'her', 'nails?'], key: [2], why: 'painted is the V3.' },
  { t: 'mc', hint: 'Questions move the helper to the front. Who or what got painted: Ploy, or her nails?', q: 'Ploy sits between Has and the V3. Is this the causative passive?', key: 'No. Ploy is the subject of a question → PERFECT TENSE', wrong: ['Yes. Has + a thing + V3 → CAUSATIVE PASSIVE', 'No. It is PASSIVE: Ploy got painted', 'Yes. Someone painted Ploy'],
    why: 'In a question the helper has jumps in front of the subject. Ask "Who or what got painted?" Her nails, and they come after the V3. The causative question is: Does Ploy have her nails painted?' }] },
{ id: 'W7', lab: 'twin', steps: [
  { t: 'mc', q: 'Advice for next week: a repair shop can do the job. Which sentence says this?', key: 'Mint should have the wheel fixed.', wrong: ['Mint should have fixed the wheel.', 'Mint should have the wheel fix.', 'Mint should be fixed the wheel.'],
    why: 'should + have + the wheel + fixed: modal + causative. The thing is in the middle, so a shop does it.' },
  { t: 'mc', q: 'What does "Mint should have fixed the wheel" mean?', key: 'She did not fix it, and that was a mistake', wrong: ['A repair shop should fix it next week', 'She fixed it, and it was a good idea', 'A repair shop is fixing it now'],
    why: 'should have + fixed side by side = a past mistake (she did not do it). Move the wheel into the middle and it becomes advice about a service.' }] },
{ id: 'W8', lab: 'twin', steps: [
  { t: 'mc', q: 'We will take our class photo ourselves, and it will be done before 9 tomorrow. Which sentence says this?', key: 'We will have taken our class photo by 9.', wrong: ['We will have our class photo taken by 9.', 'We will have our class photo take by 9.', 'Our class photo will have taken by 9.'],
    why: 'will have + taken side by side = future perfect: we do it ourselves, before 9.' },
  { t: 'mc', q: 'A photographer will do it for us. Which sentence says this?', key: 'We will have our class photo taken.', wrong: ['We will have taken our class photo.', 'We will have our class photo taking.', 'We will be taken our class photo.'],
    why: 'will have + our class photo + taken: the thing is in the middle, so someone else takes it.' }] },
{ id: 'Q9', lab: 'ask', sent: 'Nana got her hair dyed at the mall.', steps: [
  { t: 'mc', q: 'Make the question.', key: 'Did Nana get her hair dyed at the mall?', wrong: ['Got Nana her hair dyed at the mall?', 'Did Nana got her hair dyed at the mall?', 'Was Nana get her hair dyed at the mall?'],
    why: 'get is a main verb, like causative have: Did + subject + get (base form) + thing + V3.' },
  { t: 'mc', q: 'Nana writes the same idea in a formal email. Change one word.', key: 'got → had', wrong: ['got → was', 'dyed → dye', 'got → has been'],
    why: 'get + thing + V3 is casual. have + thing + V3 is neutral and fits formal writing: Nana had her hair dyed.' }] },
{ id: 'W9', lab: 'twin', steps: [
  { t: 'mc', hint: 'After have + person, use the base verb with no to: have someone do.', q: 'Name the doer (the tailor) BEFORE the dress. Which sentence is correct?', key: 'Pim had a tailor make her dress.', wrong: ['Pim had a tailor made her dress.', 'Pim had a tailor to make her dress.', 'Pim had a tailor making by her dress.'],
    why: 'have + person + base verb (no to): the person does the action, so the verb is active: make.' },
  { t: 'mc', q: 'Now put the dress in the middle and keep the doer.', key: 'Pim had her dress made by a tailor.', wrong: ['Pim had her dress make by a tailor.', 'Pim had made her dress by a tailor.', 'Pim was made her dress by a tailor.'],
    why: 'have + thing + V3: the dress got made, so use the V3. The doer is often not named, but you can add by + doer when it matters.' }] },
{ id: 'W10', lab: 'twin', steps: [
  { t: 'mc', q: '"Fah\'s phone was stolen." / "Fah had her phone stolen." Both are correct. What changes?', key: 'The subject: the phone, or Fah (the person it happened to)', wrong: ['The time: one is past, one is present', 'The doer: in the second one, Fah stole it', 'The plan: in the second one, Fah arranged it'],
    why: 'Same event, same thief. The plain passive talks about the phone; the causative passive talks about Fah and what happened to her. Formal reports often prefer: Her phone was stolen.' }] },
{ id: 'B13', lab: 'build', ctx: 'You love Bow\'s dress. You want the name of the tailor\'s shop.', steps: [
  { t: 'order', q: 'Build the question.', blocks: ['Where', 'did', 'you', 'have', 'that dress', 'made?'],
    why: 'Question word + did + subject + have (base form) + thing + V3. The thing stays in the middle.' }] },
{ id: 'M10', lab: 'time', sent: 'We ____ the classroom repainted next weekend. The painters are booked.', v3: 'repainted', steps: [
  { t: 'mc', q: 'Put the time on have.', key: 'are having', wrong: ['had', 'have had', 'were having'], why: 'A fixed arrangement in the future → are having (present continuous for plans). will have also works, but it is not offered here.' },
  { t: 'mc', q: 'What does it mean?', key: 'A future plan', wrong: ['Happening now', 'A habit', 'One time in the past'], why: 'next weekend + booked = a plan.' }] },
{ id: 'T19', lab: 'tree', sent: 'Mai got her phone stolen because she left it on the table.', steps: [{ t: 'exit', key: 'bad',
  why: 'got + her phone + stolen: a bad experience. With get it can hint she was partly to blame (she left it out).' }] },
{ id: 'Q10', lab: 'ask', sent: 'Mint has had her suitcase wheel fixed.', steps: [
  { t: 'mc', q: 'Make the question.', key: 'Has Mint had her suitcase wheel fixed?', wrong: ['Does Mint have had her suitcase wheel fixed?', 'Has Mint her suitcase wheel fixed?', 'Had Mint had her suitcase wheel fixed?'],
    why: 'has is the helper (the time), so it moves to the front. had stays: it is the causative have.' }] },
{ id: 'Q11', lab: 'ask', sent: 'Mint has had her suitcase wheel fixed.', steps: [
  { t: 'mc', q: 'Make it negative, with yet.', key: 'Mint hasn\'t had her suitcase wheel fixed yet.', wrong: ['Mint doesn\'t have had her suitcase wheel fixed yet.', 'Mint hasn\'t her suitcase wheel fixed yet.', 'Mint hasn\'t had fixed her suitcase wheel yet.'],
    why: 'has is the helper, so the negative is hasn\'t. Then the causative stays whole: had + her suitcase wheel + fixed.' }] }
];
