const caseFiles = [
  {
    id: 'blackwood',
    number: 'CASE 01',
    title: 'The Blackwood Manor',
    kicker: 'THE DISAPPEARING DIARY',
    description: 'A private journal vanished from a locked study on a stormy night. One key. Three stories.',
    scene: 'scene-manor',
    difficulty: 1,
    minutes: '15–20 MIN',
    briefing: 'At Blackwood Manor, a leather-bound journal disappeared from the locked study between 8:30 and 9:00 p.m. The window was latched from the inside and the door shows no sign of damage. Three people were still in the house. The journal was valuable to its owner, but not worth a fortune.',
    suspects: [
      { id: 'beatrice', name: 'Beatrice Vale', role: 'HOUSE STEWARD', mark: 'B', description: 'Managed the household and kept the study key ledger. Says she filed all the keys at 8:30.' },
      { id: 'thomas', name: 'Thomas Reed', role: 'GROUNDSKEEPER', mark: 'T', description: 'Was checking the greenhouse before leaving for the night. Says he was off the grounds by 8:30.' },
      { id: 'clara', name: 'Clara Wren', role: 'THE OWNER’S NIECE', mark: 'C', description: 'Was visiting for tea and waiting in the drawing room. Says she never went upstairs.' }
    ],
    evidence: [
      { title: 'The study window', summary: 'The storm left no trace at the latch.', detail: 'Rain streaks on the outside of the study window are unbroken. The latch is still fastened from the inside, and its dust is undisturbed. Whoever took the journal did not use the window.', mark: '01' },
      { title: 'The key ledger', summary: 'One entry breaks the steward’s timeline.', detail: 'The study key log shows Beatrice checking out the study key at <strong>8:48 p.m.</strong> She told the owner she had returned every key at 8:30. No one else signed out the key that evening.', mark: '02' },
      { title: 'The wax seal', summary: 'A fresh fleck clung to the key ring.', detail: 'A spot of red sealing wax was caught in the key ring’s teeth. It matches the distinctive wax used to close Beatrice’s household supply ledger. The other keys carry no wax.', mark: '03' },
      { title: 'The owner’s note', summary: 'The journal was left in its locked drawer.', detail: 'The owner confirms the journal was in a locked study drawer at 8:20. Only the study key opens the room. When the journal went missing, the drawer was open but undamaged.', mark: '04' }
    ],
    answer: 'beatrice',
    hints: [
      'Cross-check what each person said against the written timeline. Which account has a time that cannot be true?',
      'The window is a distraction. The key ledger records who actually entered the study.',
      'One person checked out the study key after claiming it had already been put away. Look at the wax on that key ring, too.'
    ],
    solutionTitle: 'Beatrice took the journal.',
    solution: 'Beatrice said she had filed the keys at 8:30, but the ledger records her taking the study key at 8:48. The undamaged door and latched window rule out an outside entry, and the fresh wax on the key ring ties it to her household supplies. Her own records contradict her story.',
    lesson: 'Compare statements against independent records. A small contradiction in a timeline can be more reliable than a confident alibi.'
  },
  {
    id: 'masterpiece',
    number: 'CASE 02',
    title: 'The Stolen Masterpiece',
    kicker: 'VANISHED FROM THE GALLERY',
    description: 'A priceless painting vanished from a museum overnight. The exit log says it was never there.',
    scene: 'scene-museum',
    difficulty: 2,
    minutes: '20–30 MIN',
    briefing: 'A painting vanished from the city museum between closing and the morning inventory. Its frame was left behind, no alarm sounded, and the freight exit log lists only a crate of empty frames. Three people had reason to be in the west gallery after closing.',
    suspects: [
      { id: 'mira', name: 'Mira Chen', role: 'REGISTRAR', mark: 'M', description: 'Prepared the museum’s outgoing loan forms. Says she left before the gallery was locked.' },
      { id: 'owen', name: 'Owen Price', role: 'NIGHT GUARD', mark: 'O', description: 'Patrolled the west gallery. Says the security system stayed armed all night.' },
      { id: 'celeste', name: 'Celeste Ward', role: 'RESTORER', mark: 'C', description: 'Worked on nearby frames and used a supply crate to take tools home.' }
    ],
    evidence: [
      { title: 'The alarm report', summary: 'No alarm was switched off.', detail: 'The gallery sensor stayed armed from closing until staff arrived. There is no record of the doors or windows being opened after hours.', mark: '01' },
      { title: 'The freight manifest', summary: 'One crate had a false label.', detail: 'A crate labeled “empty frames” left the freight exit at <strong>11:10 p.m.</strong> It was signed out under Mira’s registrar code. The museum’s old frames are normally stored in a different building.', mark: '02' },
      { title: 'Packing material', summary: 'The crate was sized for a canvas.', detail: 'The inner lining of the crate holds a fresh imprint the exact size of the missing painting. The foam was cut cleanly with the museum’s packing knife, which is kept in the registrar’s office.', mark: '03' },
      { title: 'The duty roster', summary: 'The registrar was still on site.', detail: 'Mira’s badge opened the freight corridor at 11:14 p.m., four minutes after the crate was logged out. Owen’s patrol record stayed in the gallery, while Celeste’s checkout was at 9:05 p.m.', mark: '04' }
    ],
    answer: 'mira',
    hints: [
      'With the alarm still armed, think about how the painting could have left without anyone entering the gallery.',
      'The “empty frames” crate left after closing. Find out who had authority to label and release it.',
      'The freight manifest and the badge log point to the same person.'
    ],
    solutionTitle: 'Mira smuggled it out in the crate.',
    solution: 'Mira used her registrar code to label a crate as empty frames, then her badge opened the freight corridor minutes later. The crate’s inner imprint matches the missing canvas. The painting left through an authorized-looking shipment, so the alarm never needed to be disabled.',
    lesson: 'An official process can be used as cover. Check who created a record and whether another clue independently confirms it.'
  },
  {
    id: 'millers',
    number: 'CASE 03',
    title: 'The Last Night at Miller’s',
    kicker: 'THE MISSING LEDGER',
    description: 'A private club ledger disappeared after closing. The last person to leave insists the office was empty.',
    scene: 'scene-millers',
    difficulty: 2,
    minutes: '20–30 MIN',
    briefing: 'Miller’s jazz club is closing for good, and the owner’s handwritten ledger has vanished from the locked office. The ledger contains the club’s old booking notes and is more sentimental than valuable. Three people stayed late to help clear the place.',
    suspects: [
      { id: 'ada', name: 'Ada Brooks', role: 'BAR MANAGER', mark: 'A', description: 'Closed the cash drawer and handed in the office key. Says the office was empty.' },
      { id: 'leo', name: 'Leo March', role: 'PIANIST', mark: 'L', description: 'Packed his sheet music after the final set. Says he never went near the office.' },
      { id: 'finch', name: 'Finch Doyle', role: 'NIGHT CLEANER', mark: 'F', description: 'Was asked to sweep the back hall and lock up. Says the office door stayed shut.' }
    ],
    evidence: [
      { title: 'The sign-out sheet', summary: 'The final checkout time was copied over.', detail: 'Ada wrote that she returned the office key at <strong>12:05 a.m.</strong> The ink beneath the final digit is still wet, and the original impression reads 12:35.', mark: '01' },
      { title: 'The music case', summary: 'A corner of paper caught in the latch.', detail: 'A strip torn from the missing ledger was caught in the latch of Leo’s sheet-music case. Its ragged edge fits a torn corner left on the ledger’s last page.', mark: '02' },
      { title: 'The back-hall camera', summary: 'Someone came back after the first checkout.', detail: 'The hallway camera shows Leo leaving at 12:12, returning alone at 12:31, and leaving again at 12:38. He said he left once, before 12:15.', mark: '03' },
      { title: 'The office key', summary: 'The door could only be opened with Ada’s key.', detail: 'The office key was still on Ada’s ring when it was handed to the owner in the morning. The key was copied once for staff emergencies; the copy is kept in the music cabinet, where Leo packed his case.', mark: '04' }
    ],
    answer: 'leo',
    hints: [
      'One person’s story disagrees with a record of who returned after closing.',
      'Look for something that links the missing ledger directly to a suspect’s belongings.',
      'The torn paper and the camera both point to the person who said they only left once.'
    ],
    solutionTitle: 'Leo took the ledger.',
    solution: 'Leo’s case contains a torn strip that fits the ledger, and the camera shows him returning after he claimed to have left. The office key copy was stored in the music cabinet, where he packed his case. The physical clue, timeline, and access all line up.',
    lesson: 'A timeline narrows down opportunity; a physical trace ties a person to the object. The strongest deduction uses both.'
  }
];

const storageKey = 'casefile-progress-v1';
const unlockedAchievements = [
  { id: 'first-clue', title: 'Eyes Open', detail: 'Examine your first piece of evidence.', mark: '◉', earned: (progress) => Object.values(progress.cases).some((entry) => entry.reviewed.length > 0) },
  { id: 'all-clues', title: 'Nothing Missed', detail: 'Read every clue in an investigation.', mark: '⌕', earned: (progress) => Object.entries(progress.cases).some(([id, entry]) => entry.reviewed.length === caseFiles.find((file) => file.id === id)?.evidence.length) },
  { id: 'first-solve', title: 'Case Closed', detail: 'Solve your first mystery.', mark: '✹', earned: (progress) => Object.values(progress.cases).some((entry) => entry.solved) },
  { id: 'three-solves', title: 'Night Watch', detail: 'Solve all three investigations.', mark: '♜', earned: (progress) => caseFiles.every((file) => progress.cases[file.id]?.solved) }
];

const caseGrid = document.querySelector('#case-grid');
const savedCases = document.querySelector('#saved-cases');
const achievementGrid = document.querySelector('#achievement-grid');
const activeCount = document.querySelector('#active-count');
const caseCount = document.querySelector('#case-count');
const homeView = document.querySelector('#view-home');
const caseView = document.querySelector('#case-view');
const toast = document.querySelector('#toast');
const navigation = document.querySelector('#primary-nav');
const menuButton = document.querySelector('.mobile-menu');
let currentCase = null;
let focusedCase = 0;
let toastTimer;
let persistenceFailed = false;
let progress = loadProgress();

function emptyProgress() {
  return { cases: {} };
}

function loadProgress() {
  try {
    const stored = localStorage.getItem(storageKey);
    if (!stored) return emptyProgress();
    const parsed = JSON.parse(stored);
    if (!parsed || typeof parsed !== 'object' || !parsed.cases || typeof parsed.cases !== 'object') {
      throw new Error('The saved progress has an unexpected format.');
    }
    const clean = emptyProgress();
    for (const file of caseFiles) {
      const entry = parsed.cases[file.id];
      if (!entry || typeof entry !== 'object') continue;
      clean.cases[file.id] = {
        opened: Boolean(entry.opened),
        reviewed: Array.isArray(entry.reviewed) ? entry.reviewed.filter((id) => file.evidence.some((clue) => clue.mark === id)) : [],
        solved: Boolean(entry.solved) && entry.answer === file.answer,
        answer: entry.answer === file.answer ? file.answer : null,
        hintCount: Number.isInteger(entry.hintCount) ? Math.min(Math.max(entry.hintCount, 0), file.hints.length) : 0
      };
    }
    return clean;
  } catch (error) {
    if (error instanceof SyntaxError) {
      showToast('Saved progress could not be read. A fresh case file was started.');
    } else if (error instanceof DOMException) {
      persistenceFailed = true;
      showToast('Browser storage is unavailable. Progress will last only for this visit.');
    } else {
      showToast('Saved progress was incomplete. A fresh case file was started.');
    }
    return emptyProgress();
  }
}

function saveProgress() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(progress));
    persistenceFailed = false;
  } catch {
    if (!persistenceFailed) {
      persistenceFailed = true;
      showToast('Could not save progress in this browser. You can keep playing for this visit.');
    }
  }
  renderCaseCards();
  renderProgressViews();
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('visible');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove('visible'), 4400);
}

function entryFor(id) {
  if (!progress.cases[id]) {
    progress.cases[id] = { opened: false, reviewed: [], solved: false, answer: null, hintCount: 0 };
  }
  return progress.cases[id];
}

function renderCaseCards() {
  caseGrid.innerHTML = caseFiles.map((file, index) => {
    const entry = progress.cases[file.id];
    const status = entry?.solved ? 'SOLVED' : entry?.opened ? `${entry.reviewed.length}/${file.evidence.length} CLUES` : `EST. TIME: ${file.minutes}`;
    return `<article class="case-card${index === focusedCase ? ' featured' : ''}" data-card-index="${index}">
      <button type="button" data-open-case="${file.id}" aria-label="Open ${file.title}, difficulty ${file.difficulty} out of 3">
        <span class="scene ${file.scene}" aria-hidden="true"><span class="paperclip">⌁</span></span>
        <span class="card-filetag">${file.number}</span>
        <span class="card-copy">
          <span class="case-kicker">${file.kicker}</span>
          <strong class="card-copy-title">${file.title}</strong>
          <span class="card-description">${file.description}</span>
          <span class="card-meta"><span>◆ ${'★'.repeat(file.difficulty)}${'☆'.repeat(3 - file.difficulty)}</span><span>${status}</span></span>
        </span>
      </button>
    </article>`;
  }).join('');
}

function renderProgressViews() {
  const entries = Object.entries(progress.cases).filter(([, entry]) => entry.opened);
  activeCount.textContent = String(entries.filter(([, entry]) => !entry.solved).length);
  caseCount.textContent = `${caseFiles.length} investigations / evidence first, answers later`;
  savedCases.innerHTML = entries.length ? entries.map(([id, entry]) => {
    const file = caseFiles.find((item) => item.id === id);
    if (!file) return '';
    const status = entry.solved ? 'Case solved' : `${entry.reviewed.length} of ${file.evidence.length} clues examined`;
    return `<article class="saved-row"><div><p class="eyebrow">${file.number}</p><h2>${file.title}</h2></div><div><p>${status}</p></div><button class="button button-outline" type="button" data-open-case="${file.id}">${entry.solved ? 'Review file' : 'Continue'} →</button></article>`;
  }).join('') : '<div class="empty-state"><h2>No open files yet.</h2><p>Choose an investigation and start collecting clues. Your open cases will be filed here.</p><button class="button" type="button" data-go-home>Browse cases</button></div>';
  achievementGrid.innerHTML = unlockedAchievements.map((badge) => {
    const earned = badge.earned(progress);
    return `<article class="achievement-card${earned ? ' unlocked' : ''}"><span class="achievement-icon" aria-hidden="true">${badge.mark}</span><h2>${badge.title}</h2><p>${badge.detail}</p><span class="achievement-state">${earned ? '✦ UNLOCKED' : '◇ IN YOUR FUTURE'}</span></article>`;
  }).join('');
}

function renderHome() {
  renderCaseCards();
  renderProgressViews();
}

function openCase(id) {
  const file = caseFiles.find((item) => item.id === id);
  if (!file) {
    showToast('That case file could not be found.');
    return;
  }
  currentCase = file;
  document.querySelectorAll('#primary-nav [data-view]').forEach((link) => link.removeAttribute('aria-current'));
  menuButton.setAttribute('aria-expanded', 'false');
  navigation.classList.remove('open');
  const entry = entryFor(file.id);
  entry.opened = true;
  saveProgress();
  renderCase(file);
  homeView.hidden = true;
  document.querySelectorAll('[data-view-panel]').forEach((panel) => { panel.hidden = true; });
  caseView.hidden = false;
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderCase(file) {
  const entry = entryFor(file.id);
  document.querySelector('#case-number').textContent = `${file.number} / CONFIDENTIAL`;
  document.querySelector('#case-title').textContent = file.title;
  document.querySelector('#case-summary').textContent = file.description;
  document.querySelector('#case-difficulty').innerHTML = `<span>DIFFICULTY</span><strong>${'★'.repeat(file.difficulty)}${'☆'.repeat(3 - file.difficulty)}</strong><span>EST. ${file.minutes}</span>`;
  document.querySelector('#case-briefing').textContent = file.briefing;
  document.querySelector('#solve-case-number').textContent = file.number;
  document.querySelector('#suspect-grid').innerHTML = file.suspects.map((suspect) =>
    `<article class="suspect-card"><span class="portrait" aria-hidden="true">${suspect.mark}</span><div><h3>${suspect.name}</h3><span class="suspect-role">${suspect.role}</span></div><p>${suspect.description}</p></article>`
  ).join('');
  document.querySelector('#evidence-total-count').textContent = String(file.evidence.length);
  document.querySelector('#evidence-grid').innerHTML = file.evidence.map((clue) => {
    const reviewed = entry.reviewed.includes(clue.mark);
    return `<article class="evidence-card"><button class="evidence-toggle" type="button" aria-expanded="${reviewed}" aria-controls="clue-${file.id}-${clue.mark}"><span class="clue-mark">FILE ${clue.mark}</span><span><strong>${clue.title}</strong><small>${clue.summary}</small></span><span class="clue-expand" aria-hidden="true">${reviewed ? '−' : '+'}</span></button><div class="evidence-detail" id="clue-${file.id}-${clue.mark}"${reviewed ? '' : ' hidden'}><p>${clue.detail}</p></div></article>`;
  }).join('');
  document.querySelector('#suspect-options').innerHTML = file.suspects.map((suspect) =>
    `<label class="suspect-option"><input type="radio" name="suspect" value="${suspect.id}"${entry.solved ? ' disabled' : ''}><span>${suspect.name}</span></label>`
  ).join('');
  document.querySelector('#answer-feedback').textContent = '';
  document.querySelector('#case-solved').hidden = !entry.solved;
  document.querySelector('#solve-form').hidden = entry.solved;
  document.querySelector('#solve-instruction').hidden = entry.solved;
  document.querySelector('#hint-button').hidden = entry.solved;
  const hintCard = document.querySelector('#hint-card');
  hintCard.hidden = entry.hintCount === 0;
  document.querySelector('#hint-text').textContent = entry.hintCount ? file.hints[entry.hintCount - 1] : '';
  document.querySelector('#hint-button').textContent = entry.hintCount >= file.hints.length ? 'All hints revealed' : entry.hintCount ? 'Another nudge ↗' : 'Need a hint? ↗';
  document.querySelector('#hint-button').disabled = entry.hintCount >= file.hints.length;
  if (entry.solved) renderSolution(file);
  updateSolveAvailability(file);
}

function updateSolveAvailability(file) {
  const entry = entryFor(file.id);
  const button = document.querySelector('#solve-submit');
  const allReviewed = entry.reviewed.length === file.evidence.length;
  button.disabled = !allReviewed;
  button.textContent = allReviewed ? 'Submit your deduction' : 'Examine every clue first';
  document.querySelector('#evidence-open-count').textContent = String(entry.reviewed.length);
}

function renderSolution(file) {
  document.querySelector('#solution-title').textContent = file.solutionTitle;
  document.querySelector('#solution-copy').textContent = file.solution;
  document.querySelector('#solution-lesson').textContent = file.lesson;
}

function closeCase() {
  currentCase = null;
  caseView.hidden = true;
  document.querySelectorAll('[data-view-panel]').forEach((panel) => { panel.hidden = panel.dataset.viewPanel !== 'home'; });
  setActiveView('home');
  window.location.hash = 'home';
  renderHome();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function setActiveView(name) {
  document.querySelectorAll('[data-view-panel]').forEach((panel) => {
    panel.hidden = panel.dataset.viewPanel !== name;
  });
  document.querySelectorAll('#primary-nav [data-view]').forEach((link) => {
    if (link.dataset.view === name) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  caseView.hidden = true;
  menuButton.setAttribute('aria-expanded', 'false');
  navigation.classList.remove('open');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function handleNavigation() {
  const requested = window.location.hash.replace('#', '');
  if (requested.startsWith('case/')) {
    openCase(requested.slice(5));
    return;
  }
  const name = ['home', 'my-cases', 'achievements', 'profile'].includes(requested) ? requested : 'home';
  setActiveView(name);
  renderProgressViews();
}

caseGrid.addEventListener('click', (event) => {
  const button = event.target.closest('[data-open-case]');
  if (button) {
    window.location.hash = `case/${button.dataset.openCase}`;
    return;
  }
});

document.querySelectorAll('#primary-nav [data-view]').forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault();
    window.location.hash = link.dataset.view;
  });
});

document.body.addEventListener('click', (event) => {
  const caseButton = event.target.closest('[data-open-case]');
  if (caseButton && !caseGrid.contains(caseButton)) window.location.hash = `case/${caseButton.dataset.openCase}`;
  if (event.target.closest('[data-go-home]')) window.location.hash = 'home';
});

document.querySelector('.previous').addEventListener('click', () => {
  focusedCase = (focusedCase - 1 + caseFiles.length) % caseFiles.length;
  renderCaseCards();
});
document.querySelector('.next').addEventListener('click', () => {
  focusedCase = (focusedCase + 1) % caseFiles.length;
  renderCaseCards();
});

menuButton.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') !== 'true';
  menuButton.setAttribute('aria-expanded', String(open));
  navigation.classList.toggle('open', open);
});

document.querySelector('#back-to-cases').addEventListener('click', closeCase);
document.querySelector('#next-case').addEventListener('click', closeCase);

document.querySelector('#evidence-grid').addEventListener('click', (event) => {
  const button = event.target.closest('.evidence-toggle');
  if (!button || !currentCase) return;
  const entry = entryFor(currentCase.id);
  const expanded = button.getAttribute('aria-expanded') === 'true';
  const detail = document.getElementById(button.getAttribute('aria-controls'));
  button.setAttribute('aria-expanded', String(!expanded));
  detail.hidden = expanded;
  button.querySelector('.clue-expand').textContent = expanded ? '+' : '−';
  if (!expanded) {
    const mark = button.querySelector('.clue-mark').textContent.replace('FILE ', '');
    if (!entry.reviewed.includes(mark)) {
      entry.reviewed.push(mark);
      saveProgress();
    }
  }
  updateSolveAvailability(currentCase);
});

document.querySelector('#solve-form').addEventListener('change', () => {
  document.querySelector('#answer-feedback').textContent = '';
});

document.querySelector('#solve-form').addEventListener('submit', (event) => {
  event.preventDefault();
  if (!currentCase) return;
  const entry = entryFor(currentCase.id);
  if (entry.reviewed.length !== currentCase.evidence.length) return;
  const selected = new FormData(event.currentTarget).get('suspect');
  if (!selected) {
    document.querySelector('#answer-feedback').textContent = 'Select the person your evidence points to first.';
    return;
  }
  if (selected !== currentCase.answer) {
    document.querySelector('#answer-feedback').textContent = 'That theory does not account for every clue. Revisit the timeline and the physical evidence.';
    return;
  }
  entry.solved = true;
  entry.answer = currentCase.answer;
  saveProgress();
  renderSolution(currentCase);
  document.querySelector('#case-solved').hidden = false;
  document.querySelector('#solve-form').hidden = true;
  document.querySelector('#solve-instruction').hidden = true;
  document.querySelector('#hint-button').hidden = true;
  document.querySelector('#answer-feedback').textContent = 'Your deduction fits. The case is closed.';
  showToast('Case closed. Your reasoning earned its place in the file.');
  document.querySelector('#case-solved').scrollIntoView({ behavior: 'smooth', block: 'center' });
});

document.querySelector('#hint-button').addEventListener('click', () => {
  if (!currentCase) return;
  const entry = entryFor(currentCase.id);
  if (entry.hintCount >= currentCase.hints.length) return;
  entry.hintCount += 1;
  saveProgress();
  document.querySelector('#hint-text').textContent = currentCase.hints[entry.hintCount - 1];
  document.querySelector('#hint-card').hidden = false;
  document.querySelector('#hint-button').textContent = entry.hintCount >= currentCase.hints.length ? 'All hints revealed' : 'Another nudge ↗';
  document.querySelector('#hint-button').disabled = entry.hintCount >= currentCase.hints.length;
});

document.querySelector('#reset-progress').addEventListener('click', (event) => {
  const button = event.currentTarget;
  if (button.dataset.confirmReset !== 'true') {
    button.dataset.confirmReset = 'true';
    button.textContent = 'Confirm clear?';
    showToast('Select “Confirm clear?” again to erase progress on this device.');
    return;
  }
  progress = emptyProgress();
  currentCase = null;
  button.dataset.confirmReset = 'false';
  button.textContent = 'Clear saved progress';
  try {
    localStorage.removeItem(storageKey);
  } catch {
    showToast('Progress was cleared for this visit, but the browser could not clear its saved copy.');
  }
  renderHome();
  handleNavigation();
  showToast('Your saved case files have been cleared.');
});

document.querySelectorAll('[data-view-panel]').forEach((panel) => {
  panel.addEventListener('click', (event) => {
    const button = event.target.closest('[data-open-case]');
    if (button) window.location.hash = `case/${button.dataset.openCase}`;
  });
});

window.addEventListener('hashchange', handleNavigation);
window.addEventListener('storage', (event) => {
  if (event.key === storageKey && event.newValue) {
    progress = loadProgress();
    renderHome();
    if (currentCase) renderCase(currentCase);
    showToast('Case progress was updated in another tab.');
  }
});

renderHome();
handleNavigation();
