// Още имени дни: всички допълнителни празници на една страница с бърза навигация (котви #slug)
(function () {
  const now = new Date(), today = ND.startOfDay(now), R = RT.R;
  const list = RT.GROUPS.filter((g) => g.extra);
  const nextDate = (g) => { let y = now.getFullYear(); let d = RT.groupDate(g, y); if (d < today) d = RT.groupDate(g, ++y); return d; };
  const sorted = list.slice().sort((a, b) => nextDate(a) - nextDate(b));
  const byMonth = BG.MONTHS.map((m, i) => ({ m, i, items: sorted.filter((g) => nextDate(g).getMonth() === i) })).filter((x) => x.items.length);
  const desc = window.NAME_DESC || {};
  const jump = byMonth.map((x) => `<div class="jm"><b>${x.m}</b><div class="chips">${x.items.map((g) => `<a class="chip" href="#${g.slug}">${UI.esc(g.title.replace(/^Имен ден на /, ''))}</a>`).join('')}</div></div>`).join('');
  const sec = (g) => {
    const d = nextDate(g);
    return `<section class="panel oshte" id="${g.slug}"><h3>${UI.esc(g.title)}</h3>
      <p class="muted"><b>${BG.fmt(d)} ${d.getFullYear()}</b> · ${BG.WEEKDAYS[d.getDay()]}${g.movable ? ' · подвижен празник' : ''}</p>
      <p>${UI.esc(desc[g.title] || `${g.title} се отбелязва на ${BG.fmt(d)} по църковния календар.`)}</p>
      <p><b>Имен ден имат:</b> ${UI.esc(g.names.join(', '))}.</p><p class="top"><a href="#top-jump">↑ Към навигацията</a></p></section>`;
  };
  const body = byMonth.map((x) => `<h2 class="oshte-m">${x.m}</h2>${x.items.map(sec).join('')}`).join('');
  UI.mount('names', {
    title: 'Още имени дни',
    month: now.getMonth(),
    main: `<div class="crumbs"><a href="${R.home()}">Начало</a> / <a href="${R.names()}">Имени дни</a> / Още имени дни</div>
    <header class="hero"><h1>Още имени дни по дати</h1>
      <p class="answer">Тук са събрани ${list.length} допълнителни имени дни по православния календар – с датата, кратко описание и всички имена, които празнуват. Изберете празник от навигацията или използвайте търсачката на сайта.</p></header>
    <section id="top-jump"><h2 style="margin-bottom:10px">Бърза навигация по месеци</h2><div class="jumps">${jump}</div></section>
    ${body}
    <p class="muted" style="margin-top:16px">Търсите по-известните имени дни (Ивановден, Гергьовден, Димитровден, Никулден и др.)? Вижте <a href="${R.names()}">всички имени дни</a>.</p>`,
  });
  if (location.hash) { const t = document.getElementById(decodeURIComponent(location.hash.slice(1))); if (t) t.scrollIntoView(); }
})();
