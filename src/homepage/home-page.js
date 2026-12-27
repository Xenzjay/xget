import { addSecurityHeaders } from '../utils/security.js';
import { SUPPORTED_ROUTES } from './url-converter.js';

const PAGE_STYLES = `
:root {
  color-scheme: light;
  font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", "Segoe UI", system-ui, sans-serif;
  background: #f5f5f7;
  color: #1d1d1f;
  --ink: #1d1d1f;
  --muted: #6e6e73;
  --subtle: #6e6e73;
  --line: rgba(0, 0, 0, .08);
  --panel: rgba(255, 255, 255, .76);
  --blue: #0071e3;
  --blue-dark: #0066cc;
}
* { box-sizing: border-box; }
html { min-width: 320px; background: #f5f5f7; scroll-behavior: smooth; }
body { margin: 0; min-height: 100vh; overflow-x: hidden; background: #f5f5f7; }
body::before { position: fixed; z-index: -1; inset: 0; background: radial-gradient(circle at 50% -18%, rgba(255, 255, 255, .96), transparent 48%), linear-gradient(180deg, #f5f5f7 0%, #fbfbfd 42%, #f5f5f7 100%); content: ""; }
a { color: inherit; }
button, input { font: inherit; }
button { cursor: pointer; touch-action: manipulation; }
.skip-link { position: absolute; z-index: 20; top: 12px; left: 12px; border-radius: 999px; background: var(--ink); color: #fff; padding: 10px 14px; text-decoration: none; transform: translateY(-160%); transition: transform .2s ease; }
.skip-link:focus-visible { transform: translateY(0); }
.site-header { width: min(1180px, calc(100% - 40px)); margin: 0 auto; padding: 22px 0; }
.nav { display: flex; align-items: center; justify-content: space-between; gap: 16px; }
.brand { display: inline-flex; align-items: center; gap: 10px; color: var(--ink); font-size: 1.05rem; font-weight: 650; letter-spacing: -.02em; text-decoration: none; transition: opacity .2s ease, transform .2s ease; }
.brand:hover { opacity: .72; transform: translateY(-1px); }
.brand-mark { display: grid; width: 28px; height: 28px; place-items: center; border-radius: 9px; background: var(--ink); color: #fff; font-size: .7rem; font-weight: 700; letter-spacing: -.05em; }
.nav-note { border: 1px solid var(--line); border-radius: 999px; background: rgba(255, 255, 255, .54); color: var(--muted); font-size: .78rem; padding: 7px 11px; }
main { width: min(1120px, calc(100% - 40px)); margin: 0 auto; padding: 74px 0 76px; }
.hero { max-width: 880px; margin: 0 auto; text-align: center; }
.eyebrow { display: inline-flex; align-items: center; gap: 8px; color: var(--subtle); font-size: .75rem; font-weight: 700; letter-spacing: .14em; text-transform: uppercase; }
.eyebrow::before { width: 7px; height: 7px; border-radius: 50%; background: #34c759; content: ""; box-shadow: 0 0 0 5px rgba(52, 199, 89, .12); }
h1 { max-width: 780px; margin: 18px auto 18px; font-size: clamp(2.6rem, 5.4vw, 4.8rem); font-weight: 700; letter-spacing: -.065em; line-height: 1.02; text-wrap: balance; }
.hero-title-accent { color: #007aff; }
.lead { max-width: 650px; margin: 0 auto; color: var(--muted); font-size: clamp(1rem, 2vw, 1.2rem); line-height: 1.55; text-wrap: balance; }
.privacy-note { display: inline-flex; align-items: center; gap: 6px; margin-top: 18px; color: var(--subtle); font-size: .82rem; }
.privacy-note svg { flex: 0 0 auto; }
.converter-card { max-width: 920px; margin: 58px auto 0; border: 1px solid rgba(0, 0, 0, .06); border-radius: 28px; background: var(--panel); box-shadow: 0 24px 80px rgba(0, 0, 0, .08), 0 2px 8px rgba(0, 0, 0, .04); padding: clamp(20px, 4vw, 34px); backdrop-filter: blur(24px); }
.card-heading { display: flex; align-items: flex-start; justify-content: space-between; gap: 16px; margin-bottom: 20px; text-align: left; }
.card-heading h2 { margin: 0; font-size: 1.15rem; font-weight: 650; letter-spacing: -.02em; }
.card-heading p { margin: 4px 0 0; color: var(--subtle); font-size: .88rem; line-height: 1.45; }
.card-count { flex: 0 0 auto; border: 1px solid var(--line); border-radius: 999px; color: var(--subtle); font-size: .76rem; padding: 6px 10px; white-space: nowrap; }
.input-label { display: block; margin-bottom: 9px; color: var(--ink); font-size: .86rem; font-weight: 600; text-align: left; }
.input-row { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 10px; }
.input-shell { display: flex; min-width: 0; align-items: center; gap: 10px; border: 1px solid rgba(0, 0, 0, .13); border-radius: 15px; background: rgba(255, 255, 255, .9); padding: 0 14px; }
.input-shell:focus-within { border-color: rgba(0, 113, 227, .72); background: #fff; box-shadow: 0 0 0 4px rgba(0, 113, 227, .14); }
.input-shell.invalid { border-color: #c93434; box-shadow: 0 0 0 4px rgba(201, 52, 52, .12); }
.input-icon { flex: 0 0 auto; color: var(--subtle); }
input { width: 100%; min-width: 0; border: 0; background: transparent; color: var(--ink); padding: 16px 0; }
input::placeholder { color: #76767b; }
.clear-button { display: none; flex: 0 0 auto; width: 24px; height: 24px; border: 0; border-radius: 50%; background: #e5e5ea; color: #6e6e73; font-size: 1rem; line-height: 1; padding: 0; transition: opacity .2s ease, transform .2s ease; }
.clear-button.visible { display: grid; place-items: center; }
.clear-button:hover { opacity: .72; transform: scale(1.05); }
.primary-button { display: inline-flex; min-height: 54px; align-items: center; justify-content: center; gap: 8px; border: 0; border-radius: 15px; background: var(--blue); color: #fff; font-weight: 600; padding: 0 21px; transition: transform .2s ease; white-space: nowrap; }
.primary-button:hover { background: var(--blue-dark); box-shadow: 0 8px 18px rgba(0, 113, 227, .2); transform: translateY(-1px); }
.primary-button:active { transform: translateY(0); }
.button-arrow { font-size: 1.1rem; line-height: 1; }
.message { min-height: 22px; margin: 12px 2px 0; color: #c93434; font-size: .86rem; text-align: left; }
.result { display: none; margin-top: 16px; gap: 10px; align-items: center; border-top: 1px solid var(--line); padding-top: 16px; }
.result.visible { display: flex; animation: result-in .28s ease both; }
.result-link { min-width: 0; flex: 1; overflow-wrap: anywhere; border: 1px solid rgba(0, 113, 227, .18); border-radius: 13px; background: #f4f8ff; color: #0066cc; padding: 14px 15px; text-decoration: none; }
.result-link:hover { border-color: rgba(0, 113, 227, .38); background: #edf5ff; }
.copy-button { flex: 0 0 auto; min-height: 48px; border: 1px solid rgba(0, 0, 0, .1); border-radius: 13px; background: rgba(255, 255, 255, .7); color: var(--ink); font-weight: 600; padding: 0 16px; transition: transform .2s ease; }
.copy-button:hover { border-color: rgba(0, 0, 0, .2); background: #fff; transform: translateY(-1px); }
.copy-button.is-copied { border-color: rgba(52, 199, 89, .32); background: #effbf2; color: #248a3d; }
.quick-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-top: 20px; text-align: left; }
.quick-label { margin-right: 2px; color: var(--subtle); font-size: .78rem; }
.chip { border: 1px solid rgba(0, 0, 0, .1); border-radius: 999px; background: rgba(255, 255, 255, .64); color: var(--muted); font-size: .79rem; padding: 8px 11px; transition: transform .2s ease; }
.chip:hover { border-color: rgba(0, 113, 227, .25); background: #fff; color: var(--blue); transform: translateY(-1px); }
.section { margin-top: 86px; }
.section-heading { display: flex; align-items: end; justify-content: space-between; gap: 18px; margin-bottom: 18px; }
.section-heading h2 { margin: 0; font-size: clamp(1.7rem, 4vw, 2.45rem); font-weight: 650; letter-spacing: -.055em; }
.section-heading p { max-width: 360px; margin: 0; color: var(--subtle); font-size: .88rem; line-height: 1.5; text-align: right; }
.platform-panel { border-top: 1px solid var(--line); padding-top: 19px; }
.platform-list { display: flex; flex-wrap: wrap; gap: 9px; }
.platform-pill { border: 1px solid rgba(0, 0, 0, .08); border-radius: 999px; background: rgba(255, 255, 255, .65); color: var(--muted); font-size: .79rem; padding: 8px 11px; }
.platform-pill code { margin-left: 5px; color: #76767b; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: .7rem; }
.site-footer { width: min(1120px, calc(100% - 40px)); margin: 0 auto; border-top: 1px solid var(--line); padding: 22px 0 36px; color: var(--subtle); font-size: .78rem; line-height: 1.6; }
.site-footer p { max-width: 640px; margin: 0; }
.noscript-note { width: min(1120px, calc(100% - 40px)); margin: 0 auto 28px; border: 1px solid rgba(201, 52, 52, .2); border-radius: 14px; background: #fff5f5; color: #9c2c2c; padding: 14px 16px; font-size: .86rem; }
button:focus-visible, a:focus-visible, input:focus-visible { outline: 3px solid rgba(0, 113, 227, .34); outline-offset: 3px; }
@keyframes result-in { from { opacity: 0; transform: translateY(5px); } to { opacity: 1; transform: translateY(0); } }
@media (max-width: 680px) {
  .site-header, main, .site-footer { width: min(100% - 28px, 1120px); }
  .site-header { padding-top: 16px; }
  main { padding-top: 58px; }
  h1 { font-size: clamp(2.6rem, 11vw, 4.2rem); }
  .converter-card { margin-top: 42px; border-radius: 22px; }
  .card-heading { flex-direction: column; gap: 10px; }
  .input-row { grid-template-columns: 1fr; }
  .primary-button { width: 100%; }
  .result { align-items: stretch; flex-direction: column; }
  .copy-button { width: 100%; }
  .section { margin-top: 64px; }
  .section-heading { align-items: start; flex-direction: column; }
  .section-heading p { text-align: left; }
}
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  *, *::before, *::after { animation-duration: .01ms !important; animation-iteration-count: 1 !important; transition-duration: .01ms !important; }
}
`;

/**
 * Create a short nonce for the homepage's inline style and script.
 * @returns {string} Base64-encoded nonce.
 */
function createHomepageNonce() {
  const bytes = new Uint8Array(16);
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
  crypto.getRandomValues(bytes);
  let encoded = '';
  for (let index = 0; index < bytes.length; index += 3) {
    const first = bytes[index];
    const second = bytes[index + 1] || 0;
    const third = bytes[index + 2] || 0;
    const triple = (first << 16) | (second << 8) | third;
    encoded += alphabet[(triple >> 18) & 63];
    encoded += alphabet[(triple >> 12) & 63];
    encoded += index + 1 < bytes.length ? alphabet[(triple >> 6) & 63] : '=';
    encoded += index + 2 < bytes.length ? alphabet[triple & 63] : '=';
  }
  return encoded;
}

/**
 * Render the single-domain converter page.
 * @param {string} baseUrl Current Xget origin.
 * @param {string} nonce CSP nonce for inline page assets.
 * @returns {string} Complete HTML document.
 */
function renderHomepage(baseUrl, nonce) {
  const routeData = JSON.stringify(SUPPORTED_ROUTES);
  const safeBaseUrl = JSON.stringify(baseUrl);
  return `<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#f5f5f7">
  <meta name="description" content="Xget developer resource URL converter">
  <title>Xget · 让链接更顺</title>
  <style nonce="${nonce}">${PAGE_STYLES}</style>
</head>
<body>
  <a class="skip-link" href="#main-content">跳到主要内容</a>
  <header class="site-header">
    <nav class="nav" aria-label="主导航">
      <a class="brand" href="/" aria-label="Xget 首页">
        <span class="brand-mark" aria-hidden="true">XG</span>
        <span translate="no">Xget</span>
      </a>
      <span class="nav-note">本地转换 · 不上传</span>
    </nav>
  </header>
  <main id="main-content">
    <section class="hero" aria-labelledby="page-title">
      <div class="eyebrow">Xget / Developer Links</div>
      <h1 id="page-title">把开发者资源，<br><span class="hero-title-accent">变成一条更顺的链接。</span></h1>
      <p class="lead">为 GitHub、npm、PyPI、Hugging Face、容器注册表和 AI API 生成当前 Xget 实例的加速地址。</p>
      <span class="privacy-note">
        <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3 5 6v5c0 4.6 2.8 8.5 7 10 4.2-1.5 7-5.4 7-10V6l-7-3Z"/><path d="m9.5 12 1.7 1.7 3.5-3.5"/></svg>
        链接只在浏览器本地处理
      </span>
    </section>
    <section class="converter-card" aria-labelledby="converter-title">
      <div class="card-heading">
        <div>
          <h2 id="converter-title">生成加速链接</h2>
          <p>粘贴一个开发者资源地址，马上得到当前实例的入口。</p>
        </div>
        <span id="route-count" class="card-count"></span>
      </div>
      <form id="converter-form">
        <label class="input-label" for="source-url">资源 URL</label>
        <div class="input-row">
          <div class="input-shell">
            <svg class="input-icon" aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>
            <input id="source-url" name="source-url" type="url" inputmode="url" autocomplete="off" spellcheck="false" placeholder="https://github.com/user/repo/releases/…" required aria-describedby="message" aria-invalid="false">
            <button id="clear-button" class="clear-button" type="button" aria-label="清空链接">×</button>
          </div>
          <button class="primary-button" type="submit">生成链接 <span class="button-arrow" aria-hidden="true">↗</span></button>
        </div>
      </form>
      <div id="message" class="message" role="status" aria-live="polite"></div>
      <div id="result" class="result" aria-live="polite">
        <a id="result-link" class="result-link" target="_blank" rel="noreferrer" translate="no"></a>
        <button id="copy-button" class="copy-button" type="button">复制链接</button>
      </div>
      <div class="quick-actions" aria-label="示例链接">
        <span class="quick-label">试试这些</span>
        <button class="chip example" type="button" data-example="https://github.com/xixu-me/xget">GitHub 仓库</button>
        <button class="chip example" type="button" data-example="https://registry.npmjs.org/lodash">npm 包</button>
        <button class="chip example" type="button" data-example="https://pypi.org/simple/requests/">PyPI 包</button>
        <button class="chip example" type="button" data-example="https://ghcr.io/v2/library/alpine/manifests/latest">GHCR 镜像</button>
      </div>
    </section>
    <section class="section platform-panel" aria-labelledby="routes-title">
      <div class="section-heading">
        <h2 id="routes-title">支持的入口</h2>
        <p>从代码、包管理到容器与 AI API，保持原有白名单路由。</p>
      </div>
      <div id="route-list" class="platform-list"></div>
    </section>
  </main>
  <footer class="site-footer">
    <p>仅代理已列出的开发者资源平台。请遵守上游服务条款、版权要求和 API 使用限制。</p>
  </footer>
  <noscript><p class="noscript-note">需要启用 JavaScript 才能在浏览器本地生成加速链接。</p></noscript>
  <script nonce="${nonce}">
    const BASE_URL = ${safeBaseUrl};
    const ROUTES = ${routeData};
    const form = document.getElementById('converter-form');
    const input = document.getElementById('source-url');
    const message = document.getElementById('message');
    const result = document.getElementById('result');
    const resultLink = document.getElementById('result-link');
    const copyButton = document.getElementById('copy-button');
    const clearButton = document.getElementById('clear-button');
    const routeList = document.getElementById('route-list');
    const routeCount = document.getElementById('route-count');

    function normalizeHost(host) { return host.toLowerCase().replace(/^www\\./, ''); }
    function parseSource(value) {
      const trimmed = value.trim();
      if (!trimmed) throw new Error('请输入需要加速的链接');
      return new URL(/^[a-z][a-z\\d+.-]*:\\/\\//i.test(trimmed) ? trimmed : 'https://' + trimmed);
    }
    function convert(value) {
      const source = parseSource(value);
      if (source.protocol !== 'http:' && source.protocol !== 'https:') throw new Error('只支持 http:// 或 https:// 链接');
      if (source.username || source.href.includes('@')) throw new Error('链接中不能包含用户名或密码');
      const base = new URL(BASE_URL);
      if (normalizeHost(source.hostname) === normalizeHost(base.hostname)) return source.toString();
      const route = ROUTES.find(item => item.host === normalizeHost(source.hostname));
      if (!route) throw new Error('暂不支持 ' + source.hostname + '，请查看支持列表');
      if (source.pathname === '/' && !source.search) throw new Error('请粘贴具体的文件、仓库、包或 API 链接');
      const target = new URL(route.prefix + source.pathname.replace(/^\\//, ''), base);
      target.search = source.search;
      target.hash = source.hash;
      return target.toString();
    }
    function showResult(value) {
      message.textContent = '';
      input.setAttribute('aria-invalid', 'false');
      input.closest('.input-shell').classList.remove('invalid');
      resultLink.href = value;
      resultLink.textContent = value;
      result.classList.add('visible');
    }
    function setInvalid(isInvalid) {
      input.setAttribute('aria-invalid', String(isInvalid));
      input.closest('.input-shell').classList.toggle('invalid', isInvalid);
    }
    function updateClearButton() { clearButton.classList.toggle('visible', Boolean(input.value)); }
    form.addEventListener('submit', event => {
      event.preventDefault();
      result.classList.remove('visible');
      try { showResult(convert(input.value)); }
      catch (error) { setInvalid(true); message.textContent = error.message || '链接转换失败，请检查后重试'; input.focus(); }
    });
    copyButton.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(resultLink.href);
        copyButton.textContent = '已复制';
        copyButton.classList.add('is-copied');
        setTimeout(() => { copyButton.textContent = '复制链接'; copyButton.classList.remove('is-copied'); }, 1400);
      } catch {
        message.textContent = '复制失败，请手动选择结果链接';
      }
    });
    clearButton.addEventListener('click', () => { input.value = ''; input.focus(); result.classList.remove('visible'); message.textContent = ''; setInvalid(false); updateClearButton(); });
    input.addEventListener('input', () => { setInvalid(false); updateClearButton(); });
    document.querySelectorAll('[data-example]').forEach(button => button.addEventListener('click', () => {
      input.value = button.dataset.example;
      updateClearButton();
      form.requestSubmit();
    }));
    routeCount.textContent = ROUTES.length + ' 个入口';
    ROUTES.forEach(route => {
      const pill = document.createElement('span');
      const label = document.createElement('span');
      const prefix = document.createElement('code');
      pill.className = 'platform-pill';
      label.textContent = route.label;
      prefix.textContent = route.prefix;
      pill.append(label, prefix);
      routeList.appendChild(pill);
    });
  </script>
</body>
</html>`;
}

/**
 * Create the homepage response with security and no-store headers.
 * @param {string} baseUrl Current Xget origin.
 * @returns {Response} The homepage response.
 */
export function createHomepageResponse(baseUrl) {
  const nonce = createHomepageNonce();
  const headers = new Headers({
    'Cache-Control': 'no-store',
    'Content-Type': 'text/html; charset=utf-8'
  });
  addSecurityHeaders(headers);
  headers.set(
    'Content-Security-Policy',
    `default-src 'none'; img-src 'self'; style-src 'nonce-${nonce}'; script-src 'nonce-${nonce}'; connect-src 'none'; base-uri 'none'; form-action 'none'`
  );
  return new Response(renderHomepage(baseUrl, nonce), { status: 200, headers });
}
