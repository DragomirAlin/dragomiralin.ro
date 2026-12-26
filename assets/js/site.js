(() => {
  const $ = (s) => document.querySelector(s);
  const root = document.documentElement;

  // Theme
  const toggle = $('#theme-toggle');
  const system = matchMedia('(prefers-color-scheme: dark)');
  const isDark = () => (root.dataset.theme || (system.matches ? 'dark' : 'light')) === 'dark';
  const label = () => { toggle.textContent = isDark() ? 'Light' : 'Dark'; toggle.setAttribute('aria-label', `Switch to ${isDark() ? 'light' : 'dark'} theme`); };
  toggle.hidden = false;
  label();
  system.addEventListener('change', label);
  toggle.addEventListener('click', () => {
    root.dataset.theme = isDark() ? 'light' : 'dark';
    try { localStorage.setItem('theme', root.dataset.theme); } catch (e) { /* private mode */ }
    label();
  });

  // Copy buttons. Leading "$ " prompts are left out of the copied text.
  document.querySelectorAll('div.highlighter-rouge:not(.output)').forEach((block) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'copy';
    button.textContent = 'Copy';
    button.addEventListener('click', async () => {
      const text = block.querySelector('pre').innerText.replace(/^\$ /gm, '').trimEnd();
      try { await navigator.clipboard.writeText(text); button.textContent = 'Copied'; }
      catch (e) { button.textContent = 'Select and copy manually'; }
      setTimeout(() => { button.textContent = 'Copy'; }, 2000);
    });
    block.append(button);
  });

  // Table of contents: collapsed on small screens, marks the section being read
  const toc = $('.toc');
  if (toc) {
    if (matchMedia('(max-width: 60rem)').matches) toc.open = false;
    const links = [...toc.querySelectorAll('a')];
    const heads = links.map((a) => document.getElementById(decodeURIComponent(a.hash.slice(1))));
    let queued = false;
    const mark = () => {
      queued = false;
      let current = -1;
      heads.forEach((h, i) => { if (h && h.getBoundingClientRect().top < 120) current = i; });
      links.forEach((a, i) => (i === current ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
    };
    addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(mark); } }, { passive: true });
    mark();
  }

  // Search
  const dialog = $('#search'), input = $('#search-input'), results = $('#search-results'), status = $('#search-status');
  let index;
  const search = () => {
    results.replaceChildren();
    const terms = input.value.toLowerCase().split(/\s+/).filter(Boolean);
    if (!index || !terms.length) { status.textContent = ''; return; }
    const hits = index.map((p) => {
      const title = p.title.toLowerCase(), about = `${p.description} ${p.topics}`.toLowerCase(), text = p.text.toLowerCase();
      let score = 0;
      for (const t of terms) {
        const s = (title.includes(t) ? 10 : 0) + (about.includes(t) ? 4 : 0) + (text.includes(t) ? 1 : 0);
        if (!s) return null;
        score += s;
      }
      return { p, score };
    }).filter(Boolean).sort((a, b) => b.score - a.score);
    status.textContent = hits.length ? `${hits.length} ${hits.length === 1 ? 'article' : 'articles'}` : 'No articles match. Try a tool name, such as Istio or Tekton.';
    for (const { p } of hits) {
      const li = document.createElement('li'), a = document.createElement('a'), span = document.createElement('span');
      a.href = p.url; a.textContent = p.title; span.textContent = p.description;
      a.append(span); li.append(a); results.append(li);
    }
  };
  const open = async () => {
    dialog.showModal();
    input.focus();
    if (index) return;
    try { const r = await fetch(dialog.dataset.index); if (!r.ok) throw new Error(r.status); index = await r.json(); search(); }
    catch (e) { status.textContent = 'Search could not load. Check your connection and open it again.'; }
  };
  $('#search-open').hidden = false;
  $('#search-open').addEventListener('click', open);
  addEventListener('keydown', (e) => {
    if (e.key !== '/' || e.ctrlKey || e.metaKey || e.altKey || dialog.open || e.target.closest('input, textarea, select, [contenteditable]')) return;
    e.preventDefault();
    open();
  });
  input.addEventListener('input', search);
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') { e.preventDefault(); results.querySelector('a')?.click(); }
  });

  // Comments load only when asked for, so Disqus does not track every reader
  $('#load-comments')?.addEventListener('click', (e) => {
    const { disqus, url } = $('#comments').dataset;
    window.disqus_config = function () { this.page.url = url; };
    const s = document.createElement('script');
    s.src = `https://${disqus}.disqus.com/embed.js`;
    s.dataset.timestamp = Date.now();
    s.onerror = () => { $('#disqus_thread').textContent = 'Comments could not load. An ad blocker may be stopping Disqus.'; };
    document.body.append(s);
    e.target.remove();
  });
})();
