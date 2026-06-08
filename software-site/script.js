/**
 * 软件分享站 - 主脚本
 * 数据来源：data.js（全局变量 db）
 * 功能：分类筛选 / 搜索 / 展开版本 / 分页
 */

// ========== DOM 引用 ==========
const $  = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

const searchInput  = $('#searchInput');
const searchClear  = $('#searchClear');
const categoryTabs = $('#categoryTabs');
const cardGrid     = $('#cardGrid');
const emptyState   = $('#emptyState');
const pagination   = $('#pagination');
const resultCount  = $('#resultCount');

// ========== 分类图标映射（tab → emoji 兜底） ==========
const TAB_ICONS = {
  'Adobe':     '🎨',
  'Adobe-MAC': '🍎',
  '电脑办公':   '💼',
  '常用精选':   '⭐',
  '三维动画':   '🧊',
  '视频后期':   '🎬',
  '建筑设计':   '🏗️',
  '工业工程':   '⚙️',
  '数据分析':   '📊',
  '电子电路':   '🔌',
  '编程开发':   '💻',
  '其他':       '📦',
};

// ========== 全局状态 ==========
let allItems = [];         // [{ tab, title, icon, nav, versionCount }]
let filteredItems = [];
let currentTab = '全部';
let currentPage = 1;
const PAGE_SIZE = 12;

// ========== 初始化 ==========
function init() {
  // 检查数据是否加载
  if (typeof db === 'undefined') {
    cardGrid.innerHTML = '<p style="text-align:center;padding:60px;color:#e53935;">❌ 数据加载失败，请确认 data.js 文件存在。</p>';
    return;
  }

  // 将嵌套数据扁平化
  allItems = flattenData(db);
  filteredItems = [...allItems];

  renderCategories();
  renderPage();
  bindEvents();
}

// 扁平化：db[tab].list[software] → [{ tab, title, icon, nav }]
function flattenData(db) {
  const items = [];
  db.forEach((category) => {
    (category.list || []).forEach((sw) => {
      items.push({
        tab: category.tab,
        title: sw.title,
        icon: sw.icon || '',
        nav: sw.nav || [],
      });
    });
  });
  return items;
}

// ========== 筛选 ==========
function applyFilters() {
  let data = [...allItems];

  // 分类筛选
  if (currentTab !== '全部') {
    data = data.filter((item) => item.tab === currentTab);
  }

  // 搜索：匹配软件标题 + 版本名称
  const kw = searchInput.value.trim().toLowerCase();
  if (kw) {
    data = data.filter((item) => {
      if (item.title.toLowerCase().includes(kw)) return true;
      return item.nav.some((v) => v.name.toLowerCase().includes(kw));
    });
  }

  filteredItems = data;
  currentPage = 1;
  renderPage();
}

// ========== 渲染分类按钮 ==========
function renderCategories() {
  const tabs = db.map((c) => c.tab);
  const btns = ['全部', ...tabs].map((t) =>
    `<button class="cat-btn${t === '全部' ? ' active' : ''}" data-tab="${escapeHtml(t)}">${escapeHtml(t)}</button>`
  ).join('');
  categoryTabs.innerHTML = btns;
}

// ========== 渲染当前页 ==========
function renderPage() {
  const totalPages = Math.ceil(filteredItems.length / PAGE_SIZE) || 1;
  if (currentPage > totalPages) currentPage = totalPages;

  const start = (currentPage - 1) * PAGE_SIZE;
  const pageItems = filteredItems.slice(start, start + PAGE_SIZE);

  // 卡片
  if (!pageItems.length) {
    cardGrid.innerHTML = '';
    emptyState.style.display = 'block';
  } else {
    emptyState.style.display = 'none';
    cardGrid.innerHTML = pageItems.map((item, i) => cardHTML(item, start + i)).join('');
  }

  // 分页
  renderPagination(totalPages);

  // 计数
  resultCount.textContent = `共 ${filteredItems.length} 个软件`;
}

// ========== 卡片 HTML ==========
function cardHTML(item, idx) {
  const versionsHTML = item.nav.map((v) => {
    const links = [];
    if (v.xun)      links.push(`<a class="dl-btn xun" href="${escapeHtml(v.xun)}" target="_blank" rel="noopener noreferrer">⚡迅雷</a>`);
    if (v.kuake)    links.push(`<a class="dl-btn kuake" href="${escapeHtml(v.kuake)}" target="_blank" rel="noopener noreferrer">📁夸克</a>`);
    if (v.baidu)    links.push(`<a class="dl-btn baidu" href="${escapeHtml(v.baidu)}" target="_blank" rel="noopener noreferrer">☁️百度</a>`);
    if (v.tutorial) links.push(`<a class="dl-btn tutorial" href="${escapeHtml(v.tutorial)}" target="_blank" rel="noopener noreferrer">📖教程</a>`);
    if (!links.length) links.push('<span style="color:#999;font-size:0.75rem;">暂无链接</span>');
    return `<div class="version-item"><span class="version-name">${escapeHtml(v.name)}</span><div class="version-links">${links.join('')}</div></div>`;
  }).join('');

  const tabEmoji = TAB_ICONS[item.tab] || '📦';

  return `
    <div class="card" data-idx="${idx}">
      <div class="card-header" data-action="toggle">
        <div class="card-icon">
          ${item.icon ? `<img src="${escapeHtml(item.icon)}" alt="" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';">` : ''}
          <span class="icon-fallback" style="display:${item.icon ? 'none' : 'flex'};width:100%;height:100%;align-items:center;justify-content:center;">${tabEmoji}</span>
        </div>
        <div class="card-info">
          <div class="card-title">${escapeHtml(item.title)}</div>
          <div class="card-meta">
            <span class="card-cat-tag">${escapeHtml(item.tab)}</span>
            <span>${item.nav.length} 个版本</span>
          </div>
        </div>
        <span class="card-arrow">▼</span>
      </div>
      <div class="version-list">${versionsHTML}</div>
    </div>`;
}

// ========== 分页 ==========
function renderPagination(totalPages) {
  if (totalPages <= 1) { pagination.innerHTML = ''; return; }

  const pages = getPageNumbers(currentPage, totalPages);
  let html = '';
  html += `<button class="page-btn" data-page="${currentPage - 1}" ${currentPage === 1 ? 'disabled' : ''}>◀</button>`;
  pages.forEach((p) => {
    html += p === '...'
      ? '<span class="page-ellipsis">…</span>'
      : `<button class="page-btn${p === currentPage ? ' active' : ''}" data-page="${p}">${p}</button>`;
  });
  html += `<button class="page-btn" data-page="${currentPage + 1}" ${currentPage === totalPages ? 'disabled' : ''}>▶</button>`;
  pagination.innerHTML = html;
}

function getPageNumbers(current, total) {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const p = [1];
  if (current > 3) p.push('...');
  const s = Math.max(2, current - 1);
  const e = Math.min(total - 1, current + 1);
  for (let i = s; i <= e; i++) p.push(i);
  if (current < total - 2) p.push('...');
  p.push(total);
  return p;
}

// ========== 事件绑定 ==========
function bindEvents() {
  // 搜索输入（实时 + 防抖）
  let timer;
  searchInput.addEventListener('input', () => {
    // 清除按钮显隐
    searchClear.classList.toggle('visible', searchInput.value.length > 0);

    clearTimeout(timer);
    timer = setTimeout(applyFilters, 250);
  });

  // 清除搜索
  searchClear.addEventListener('click', () => {
    searchInput.value = '';
    searchClear.classList.remove('visible');
    applyFilters();
    searchInput.focus();
  });

  // 分类切换
  categoryTabs.addEventListener('click', (e) => {
    const btn = e.target.closest('.cat-btn');
    if (!btn) return;
    currentTab = btn.dataset.tab;
    $$('.cat-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    applyFilters();
  });

  // 卡片展开/折叠
  cardGrid.addEventListener('click', (e) => {
    const header = e.target.closest('.card-header');
    if (!header || header.dataset.action !== 'toggle') return;
    const card = header.closest('.card');
    card.classList.toggle('expanded');
  });

  // 分页
  pagination.addEventListener('click', (e) => {
    const btn = e.target.closest('.page-btn');
    if (!btn || btn.disabled) return;
    const page = parseInt(btn.dataset.page);
    if (isNaN(page)) return;
    currentPage = page;
    renderPage();
    window.scrollTo({ top: 280, behavior: 'smooth' });
  });
}

// ========== 辅助 ==========
function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

// ========== 启动 ==========
init();
