(() => {
  const themeButton = document.querySelector('#theme');
  const root = document.documentElement;
  const isDark = () => root.dataset.theme === 'dark';
  themeButton.setAttribute('aria-pressed', isDark());
  themeButton.addEventListener('click', () => {
    root.dataset.theme = isDark() ? 'light' : 'dark';
    themeButton.setAttribute('aria-pressed', isDark());
    try {
      localStorage.setItem('theme', root.dataset.theme);
    } catch {
      // Private browsing may disable storage. Keep the preference for this page.
    }
  });

  const filters = document.querySelector('.filters');
  if (filters) {
    const entries = document.querySelectorAll('.entry');
    const buttons = filters.querySelectorAll('button');
    for (const button of buttons) {
      button.addEventListener('click', () => {
        const tag = button.dataset.filter;
        for (const item of buttons) item.setAttribute('aria-pressed', item === button);
        for (const entry of entries) {
          entry.hidden = tag !== '' && !entry.dataset.tags.split(' ').includes(tag);
        }
      });
    }
  }

  const dialog = document.querySelector('#search');
  const field = dialog.querySelector('input');
  const status = dialog.querySelector('[role="status"]');
  const results = dialog.querySelector('.search-results');
  let posts;
  let loading = false;

  function renderResults() {
    if (!posts) return;
    const query = field.value.trim().toLowerCase();
    const words = query.split(/\s+/);
    const matches = query ? posts.filter(post => words.every(word => post.text.includes(word))) : posts;
    status.textContent = matches.length
      ? (query ? '找到 ' + matches.length + ' 篇文章' : '全部文章')
      : '没有找到相关文章，试试其他关键词。';
    results.replaceChildren();
    for (const post of matches) {
      const link = document.createElement('a');
      const time = document.createElement('time');
      link.href = post.url;
      time.textContent = post.date;
      link.append(post.title, time);
      results.append(link);
    }
  }

  async function openSearch() {
    if (dialog.open) return;
    field.value = '';
    dialog.showModal();
    field.focus();
    // A pending request also serves a dialog reopened before it finishes.
    if (loading) return;
    if (!posts) {
      loading = true;
      status.textContent = '正在加载文章索引…';
      try {
        const response = await fetch(dialog.dataset.index);
        if (!response.ok) throw new Error(response.status);
        const index = await response.json();
        if (!Array.isArray(index.data)) throw new Error('Invalid index');
        posts = index.data.map(({ title, url, date, tags }) => ({
          title, url, date, text: [title, date, ...tags].join(' ').toLowerCase()
        }));
      } catch {
        status.textContent = '文章索引暂时无法加载，请关闭后重试。';
        return;
      } finally {
        loading = false;
      }
    }
    renderResults();
  }

  document.querySelector('#search-open').addEventListener('click', openSearch);
  dialog.querySelector('button').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
  field.addEventListener('input', renderResults);
  field.addEventListener('keydown', event => {
    if (event.isComposing) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      dialog.close();
      return;
    }
    if (event.key === 'Enter') results.firstElementChild?.click();
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      results.firstElementChild?.focus();
    }
  });
  document.addEventListener('keydown', event => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      openSearch();
    }
  });
})();
