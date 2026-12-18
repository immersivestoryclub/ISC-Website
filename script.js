// Immersive Story Club - prototype interactions (no dependencies)
(() => {
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

  // 1. Lift the headset: the overlay slides up, the room comes into focus
  const hs = document.getElementById('hs');
  const room = document.getElementById('room');
  const putOn = document.getElementById('putOn');
  document.getElementById('lift').addEventListener('click', () => {
    hs.classList.add('up'); room.classList.add('on'); putOn.hidden = false;
  });
  putOn.addEventListener('click', () => {
    hs.classList.remove('up'); room.classList.remove('on'); putOn.hidden = true;
  });

  // 2. Four doors: clicking one peels its panel open and glides to it; clicking again
  //    (or its Close button) folds it away. On one-column (phone) layouts the panel
  //    opens directly under the door that was tapped.
  const doors = [...document.querySelectorAll('.door')];
  const panels = [...document.querySelectorAll('[data-panel]')];
  const noDoor = document.getElementById('noDoor');
  const grid = doors[0].parentElement;
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  const oneColumn = () => getComputedStyle(grid).gridTemplateColumns.split(' ').length === 1;
  const glide = (el) => requestAnimationFrame(() => el.scrollIntoView({ behavior: calm.matches ? 'auto' : 'smooth', block: 'start' }));

  const ordered = ['come', 'host', 'pilot', 'support'].map((k) => panels.find((x) => x.dataset.panel === k));
  const place = (panel, door) => {
    if (oneColumn() && door) {           // phone: right under the tapped door, full width
      panel.style.gridColumn = '1 / -1';
      door.after(panel);
    } else {                              // wider: all panels back below the doors, in order
      panels.forEach((x) => { x.style.gridColumn = ''; });
      noDoor.after(...ordered);
    }
  };

  const close = (door) => {
    doors.forEach((x) => { x.classList.remove('sel'); x.setAttribute('aria-expanded', 'false'); });
    panels.forEach((p) => { p.hidden = true; });
    noDoor.hidden = false;
    if (door) { door.focus({ preventScroll: true }); glide(door); }
  };

  const open = (door) => {
    const k = door.dataset.door;
    doors.forEach((x) => { const on = x === door; x.classList.toggle('sel', on); x.setAttribute('aria-expanded', String(on)); });
    panels.forEach((p) => {
      const on = p.dataset.panel === k;
      if (on) place(p, door);
      p.hidden = !on;
    });
    noDoor.hidden = true;
    const panel = panels.find((p) => p.dataset.panel === k);
    // phones: keep the tapped door in view with its panel; wider screens: go to the panel
    glide(oneColumn() ? door : panel);
  };

  doors.forEach((d) => d.addEventListener('click', () => (d.classList.contains('sel') ? close(d) : open(d))));

  // a Close button in every panel
  panels.forEach((p) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'panel-close';
    btn.textContent = 'Close';
    btn.setAttribute('aria-label', 'Close this section and go back to the doors');
    btn.addEventListener('click', () => close(doors.find((d) => d.dataset.door === p.dataset.panel)));
    p.appendChild(btn);
  });

  // if the screen is rotated or resized while a panel is open, move it to the right place
  let lastOne = oneColumn();
  window.addEventListener('resize', () => {
    const now = oneColumn();
    if (now === lastOne) return;
    lastOne = now;
    const openPanel = panels.find((p) => !p.hidden);
    const door = openPanel && doors.find((d) => d.dataset.door === openPanel.dataset.panel);
    panels.forEach((p) => place(p, now && p === openPanel ? door : null));
  });

  // 3. Research card catalogue: drawer tabs swap the index cards
  const THEORY = {
      gather: [
        { who: 'U.S. Surgeon General', yr: '2023', idea: 'Time Americans spend in person with friends fell from about 60 minutes a day in 2003 to 20 in 2020.', room: 'one film, then real faces and real time' },
        { who: 'Boothby, Clark & Bargh', yr: '2014', idea: 'People rate experiences as more intense when they are shared, even silently with a stranger.', room: 'pairs share one headset' },
        { who: 'Eric Klinenberg', yr: '2018', idea: 'Gathering places are social infrastructure: the physical conditions that decide whether relationships form.', room: 'bookstores, libraries, arts centres' },
        { who: 'Center for Humane Technology', yr: '', idea: 'An attention economy built for engagement is becoming an attachment economy that commodifies our need to bond.', room: 'finite, in person, never built to hook you' },
        { who: 'Paulo Freire', yr: '1970', idea: 'Only dialogue, which requires critical thinking, is capable of generating it.', room: 'the conversation is the point' }
      ],
      room: [
        { who: 'Hobson et al.', yr: '2018', idea: 'Rituals, repeated and formal sequences of action, help regulate emotion, performance and social connection.', room: 'the same opening words every time' },
        { who: 'Randall Collins', yr: '2004', idea: 'An interaction ritual needs people gathered with a shared focus and mood. Good ones build belonging and energy.', room: 'naming the clunk keeps focus shared' },
        { who: 'Fanning & Gaba', yr: '2007', idea: 'Learning comes from deliberate reflection on an experience, not from the experience alone.', room: 'time to unpack after every film' },
        { who: 'Drawing Together & the Artful Closer', yr: '', idea: 'Drawing an experience before explaining it moves people from analysis toward feeling and shared meaning.', room: 'group murals and drawing prompts' },
        { who: 'Douglas Harper', yr: '2002', idea: 'Images draw out different information than words alone. Image cards help people make their own meaning.', room: 'tiny tokens and debrief cards' }
      ],
      reach: [
        { who: 'Robert Putnam', yr: '2000', idea: 'Bonding networks turn inward. Bridging networks reach across difference. Most groups need some of both.', room: 'slots held for first-timers' },
        { who: 'Mark Granovetter', yr: '1973', idea: 'New information tends to reach us through weak ties: acquaintances in other circles.', room: 'moving between venues and communities' },
        { who: 'Albert Bandura', yr: '1977', idea: 'Confidence grows from doing, seeing peers do it, encouragement and a low-stakes mood.', room: 'show-and-tell turns an audience into makers' },
        { who: 'Henry Jenkins et al.', yr: '2009', idea: 'A participatory culture needs support for creating and sharing, mentorship, and a sense that contributions matter.', room: 'worldbuilding classes and open mics' },
        { who: 'National Endowment for the Arts', yr: '2022', idea: '52% of U.S. adults made or performed art, slightly more than attended arts events in person.', room: 'every session includes making' }
      ],
      care: [
        { who: 'England, Budig & Folbre', yr: '2002', idea: 'Many caring jobs pay less than workers’ education and experience would predict: the care penalty.', room: 'holding a room is skilled work' },
        { who: 'Baumol’s cost disease', yr: '', idea: 'Human-to-human work cannot be sped up like goods or software, so it looks inefficient beside them.', room: 'the human presence is the point' },
        { who: 'NDIA digital navigators', yr: '', idea: 'Trusted guides embedded in community organizations, a role that is starting to be funded.', room: 'an XR facilitator has the same shape' },
        { who: 'Community media', yr: '1984', idea: 'Cable franchise fees paid for public access centres: studios, training and local voices.', room: 'could an immersive commons work this way?' }
      ],
      values: [
        { who: 'Design Justice Network', yr: '2020', idea: 'Principles for design led by the communities it affects, via Sasha Costanza-Chock.', room: 'our Big Tech counter-examples' },
        { who: 'Joanna Macy', yr: '', idea: 'The Work That Reconnects: coming from gratitude, honoring our pain for the world, seeing with new eyes, going forth.', room: 'the arc of a gathering' },
        { who: 'Deepa Iyer', yr: '', idea: 'The Social Change Ecosystem Map: many roles, none alone.', room: 'we steward storytellers, guides and weavers' },
        { who: 'Cultural organizing', yr: '', idea: 'Building and nurturing creative communities toward social transformation through art and culture (Eve E. Wing).', room: 'art as a way to organize, not only watch' }
      ]
    };
  const cards = document.getElementById('cards');
  const tabs = document.querySelectorAll('.tab');
  const show = (k) => {
    tabs.forEach((t) => { const on = t.dataset.drawer === k; t.classList.toggle('sel', on); t.setAttribute('aria-pressed', String(on)); });
    cards.innerHTML = (THEORY[k] || []).map((c) => `<div style="display: flex; flex-direction: column; gap: 8px; padding: 18px 20px 20px; background: #fff; color: #48102D; border-top: 3px solid #8B3C6E; box-shadow: 0 6px 16px rgba(72,16,45,.14); background-image: repeating-linear-gradient(#fff 0 27px, rgba(139,60,110,.14) 27px 28px)">
<div style="display: flex; justify-content: space-between; gap: 10px; align-items: baseline"><span style="font-family: Gloock, Georgia, serif; font-size: 20px; line-height: 1.2">${esc(c.who)}</span><span style="font-size: 13px; color: #8B3C6E; white-space: nowrap">${esc(c.yr)}</span></div>
<div style="font-size: 15px; line-height: 1.55">${esc(c.idea)}</div>
<div style="font-family: 'Reenie Beanie', cursive; font-size: 22px; line-height: 1.1; color: #8B3C6E">in the room: ${esc(c.room)}</div>
</div>`).join('');
  };
  tabs.forEach((t) => t.addEventListener('click', () => show(t.dataset.drawer)));
  show('gather');
})();
