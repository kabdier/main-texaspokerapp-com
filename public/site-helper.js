// public/site-helper.js

(function() {
  'use strict';

  const CONFIG = {
    siteUrl: 'https://main-texaspokerapp.com',
    keywords: ['德州扑克app', '策略', '技巧', '实战'],
    colors: ['#2d3748', '#4a5568', '#718096', '#a0aec0']
  };

  function createPortal() {
    const portal = document.createElement('div');
    portal.id = 'helper-portal';
    portal.style.cssText = 'position:fixed;bottom:20px;right:20px;z-index:9999;font-family:Arial,sans-serif;font-size:14px;line-height:1.5;max-width:340px;';
    document.body.appendChild(portal);
    return portal;
  }

  function buildCard(title, content) {
    const card = document.createElement('div');
    card.style.cssText = 'background:#fff;border-radius:8px;box-shadow:0 4px 12px rgba(0,0,0,0.1);padding:16px;margin-bottom:12px;border:1px solid #e2e8f0;';
    const header = document.createElement('h3');
    header.textContent = title;
    header.style.cssText = 'margin:0 0 8px;font-size:16px;font-weight:600;color:#2d3748;';
    const body = document.createElement('p');
    body.textContent = content;
    body.style.cssText = 'margin:0;color:#4a5568;';
    card.appendChild(header);
    card.appendChild(body);
    return card;
  }

  function buildBadges(kwList) {
    const wrapper = document.createElement('div');
    wrapper.style.cssText = 'display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px;';
    kwList.forEach((kw, idx) => {
      const badge = document.createElement('span');
      badge.textContent = kw;
      badge.style.cssText = `display:inline-block;padding:4px 10px;border-radius:12px;background:${CONFIG.colors[idx % CONFIG.colors.length]};color:#fff;font-size:12px;font-weight:500;letter-spacing:0.3px;`;
      wrapper.appendChild(badge);
    });
    return wrapper;
  }

  function buildAccessNote() {
    const note = document.createElement('div');
    note.style.cssText = 'background:#f7fafc;border-radius:6px;padding:10px 14px;border:1px solid #edf2f7;margin-top:8px;';
    const link = document.createElement('a');
    link.href = CONFIG.siteUrl;
    link.textContent = '访问主站';
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.style.cssText = 'color:#3182ce;text-decoration:none;font-weight:600;';
    const text = document.createElement('span');
    text.textContent = ' 了解更多德州扑克app资讯与策略';
    text.style.cssText = 'color:#718096;';
    note.appendChild(link);
    note.appendChild(text);
    return note;
  }

  function renderSiteHelper() {
    if (document.getElementById('helper-portal')) return;
    const portal = createPortal();
    const card = buildCard('页面提示', '欢迎访问本站，以下是与本站核心关键词相关的标签与说明。');
    const badges = buildBadges(CONFIG.keywords);
    const note = buildAccessNote();
    portal.appendChild(card);
    portal.appendChild(badges);
    portal.appendChild(note);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', renderSiteHelper);
  } else {
    renderSiteHelper();
  }
})();