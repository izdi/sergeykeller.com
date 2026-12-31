// Filters the list that is already on the page. Without this script the whole list is simply there.
(() => {
  const $ = id => document.getElementById(id), form = $('find'), q = $('q'), topic = $('topic'), type = $('type');
  const items = [...document.querySelectorAll('#years .item')], years = [...document.querySelectorAll('#years .year')];
  const flat = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’']/g, '');
  const text = new Map(items.map(it => [it, flat(it.dataset.text)]));

  function show(remember) {
    const words = flat(q.value).split(/\s+/).filter(Boolean); let n = 0;
    for (const it of items) {
      const ok = (!topic.value || it.dataset.topics.split(' ').includes(topic.value)) && (!type.value || it.dataset.type === type.value) && words.every(w => text.get(it).includes(w));
      it.hidden = !ok; if (ok) n++;
    }
    for (const y of years) y.hidden = !y.querySelector('.item:not([hidden])');
    $('count').textContent = n === items.length ? `${n} entries` : `${n} of ${items.length} entries`;
    $('none').hidden = n > 0;
    if (!remember) return;
    const u = new URLSearchParams(); if (q.value.trim()) u.set('q', q.value.trim()); if (topic.value) u.set('topic', topic.value); if (type.value) u.set('type', type.value);
    try { history.replaceState(null, '', u.size ? `?${u}` : location.pathname); } catch { /* opened as a file */ }
  }

  const ask = new URLSearchParams(location.search);
  q.value = ask.get('q') || '';
  for (const [el, key] of [[topic, 'topic'], [type, 'type']]) if ([...el.options].some(o => o.value === ask.get(key))) el.value = ask.get(key);
  if (q.value || topic.value || type.value) document.getElementById('first').hidden = true;   // who comes with a question sees the answers first
  form.hidden = false; show(false);
  form.addEventListener('input', () => show(true));
  form.addEventListener('submit', e => e.preventDefault());
  $('clear').addEventListener('click', () => { form.reset(); q.value = topic.value = type.value = ''; show(true); q.focus(); });
})();
