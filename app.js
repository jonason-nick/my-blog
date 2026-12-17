'use strict';

const listView = document.getElementById('list-view');
const postView = document.getElementById('post-view');
const postList = document.getElementById('post-list');
const postTitle = document.getElementById('post-title');
const postDate = document.getElementById('post-date');
const postBody = document.getElementById('post-body');
const backBtn = document.getElementById('back-btn');

async function loadPosts() {
  const res = await fetch('./posts.json');
  return res.json();
}

function showList(posts) {
  listView.hidden = false;
  postView.hidden = true;
  postList.innerHTML = posts.map(p => `
    <a class="post-card" href="#${encodeURIComponent(p.file)}" data-file="${p.file}">
      <h2>${escapeHtml(p.title)}</h2>
      <time class="muted">${escapeHtml(p.date)}</time>
      ${p.excerpt ? `<p>${escapeHtml(p.excerpt)}</p>` : ''}
    </a>`).join('');
  postList.querySelectorAll('.post-card').forEach(a => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const file = a.dataset.file;
      history.pushState(null, '', '#' + encodeURIComponent(file));
      showPost(file);
    });
  });
}

async function showPost(file) {
  const posts = await loadPosts();
  const meta = posts.find(p => p.file === file);
  if (!meta) return;
  const res = await fetch('./posts/' + encodeURIComponent(file));
  const md = await res.text();
  listView.hidden = true;
  postView.hidden = false;
  postTitle.textContent = meta.title;
  postDate.textContent = meta.date;
  postBody.innerHTML = marked.parse(md);
  window.scrollTo(0, 0);
}

function escapeHtml(s) {
  return String(s ?? '').replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));
}

backBtn.addEventListener('click', () => {
  history.pushState(null, '', './');
  showList(window.__posts || []);
});

async function init() {
  window.__posts = await loadPosts();
  const hash = decodeURIComponent(location.hash.slice(1));
  if (hash && window.__posts.some(p => p.file === hash)) {
    await showPost(hash);
  } else {
    showList(window.__posts);
  }
}

window.addEventListener('popstate', () => {
  const hash = decodeURIComponent(location.hash.slice(1));
  if (hash && window.__posts.some(p => p.file === hash)) showPost(hash);
  else showList(window.__posts || []);
});

init();
