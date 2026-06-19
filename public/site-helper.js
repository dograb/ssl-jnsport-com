/**
 * 页面辅助模块：提示卡片、关键词徽章、访问说明
 * 用于在指定容器内渲染引导信息与品牌关键词
 */

(function () {
  'use strict';

  // 配置信息
  var CONFIG = {
    siteUrl: 'https://ssl-jnsport.com',
    brandName: '江南体育',
    containerSelector: '#site-helper-container',
    tags: ['体育资讯', '赛事推荐', '江南体育']
  };

  // 创建样式
  function injectStyles() {
    var css = document.createElement('style');
    css.textContent = [
      '.helper-card { background: #f9f9fc; border: 1px solid #e0e3ea; border-radius: 12px; padding: 20px; margin: 16px 0; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; box-shadow: 0 2px 6px rgba(0,0,0,0.03); }',
      '.helper-card h3 { margin: 0 0 12px 0; font-size: 1.2em; color: #1a1a2e; }',
      '.helper-card p { margin: 6px 0; color: #3a3a4a; line-height: 1.5; }',
      '.helper-card .badge { display: inline-block; background: #2c3e50; color: #fff; font-size: 0.8em; padding: 4px 10px; border-radius: 20px; margin: 4px 6px 4px 0; }',
      '.helper-card .badge.alt { background: #2980b9; }',
      '.helper-card .badge.highlight { background: #e67e22; }',
      '.helper-access { margin-top: 14px; padding: 10px 14px; background: #eef2f7; border-left: 4px solid #3498db; border-radius: 6px; font-size: 0.95em; color: #2c3e50; }',
      '.helper-access a { color: #1f6390; text-decoration: underline; }',
      '.helper-access a:hover { color: #0a314a; }'
    ].join(' ');
    document.head.appendChild(css);
  }

  // 构建卡片HTML
  function buildCardHTML(config) {
    var tagsHTML = config.tags.map(function (tag, index) {
      var cls = index === 0 ? 'badge' : (index === 1 ? 'badge alt' : 'badge highlight');
      return '<span class="' + cls + '">' + escapeHTML(tag) + '</span>';
    }).join('');

    var urlDisplay = config.siteUrl;
    var brand = config.brandName;

    return [
      '<div class="helper-card">',
      '<h3>' + escapeHTML(brand) + ' · 访问提示</h3>',
      '<p>欢迎来到 <strong>' + escapeHTML(brand) + '</strong> 官网，以下为快速导航说明。</p>',
      '<p>关键词徽章：' + tagsHTML + '</p>',
      '<div class="helper-access">',
      '📎 官方入口：<a href="' + escapeHTML(urlDisplay) + '" target="_blank" rel="noopener noreferrer">' + escapeHTML(urlDisplay) + '</a>',
      '<br>',
      '💡 本站所有内容仅供展示，请以实际页面为准。',
      '</div>',
      '</div>'
    ].join('');
  }

  // 简易HTML转义
  function escapeHTML(str) {
    var div = document.createElement('div');
    div.appendChild(document.createTextNode(str));
    return div.innerHTML;
  }

  // 渲染到目标容器
  function renderHelper(element) {
    if (!element) return;
    var cardHTML = buildCardHTML(CONFIG);
    element.innerHTML = cardHTML;
  }

  // 初始化
  function init() {
    injectStyles();
    var container = document.querySelector(CONFIG.containerSelector);
    if (container) {
      renderHelper(container);
    } else {
      // 若未找到容器，在 body 前插入
      var fallback = document.createElement('div');
      fallback.id = 'site-helper-fallback';
      document.body.insertBefore(fallback, document.body.firstChild);
      renderHelper(fallback);
      container = fallback;
    }
    console.log('[site-helper] 初始化完成，品牌：' + CONFIG.brandName);
  }

  // 等待DOM就绪
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();