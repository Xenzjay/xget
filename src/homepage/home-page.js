import { addSecurityHeaders } from '../utils/security.js';
import { SUPPORTED_ROUTES } from './url-converter.js';

const PAGE_STYLES = `
:root { color-scheme: dark; font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; background: #070b16; color: #eef2ff; }
* { box-sizing: border-box; }
body { margin: 0; min-height: 100vh; background: radial-gradient(circle at 15% 0%, #243b72 0, transparent 38%), radial-gradient(circle at 90% 15%, #173c48 0, transparent 32%), #070b16; }
main { width: min(940px, calc(100% - 32px)); margin: 0 auto; padding: 72px 0 56px; }
.eyebrow { color: #7dd3fc; font-size: .78rem; font-weight: 700; letter-spacing: .16em; text-transform: uppercase; }
h1 { margin: 14px 0 12px; font-size: clamp(2.2rem, 7vw, 4.7rem); letter-spacing: -.06em; line-height: .96; }
.lead { max-width: 650px; color: #a8b3cc; font-size: 1.05rem; line-height: 1.7; }
.card { margin-top: 32px; border: 1px solid #263452; border-radius: 22px; background: rgba(13, 20, 39, .82); box-shadow: 0 24px 80px rgba(0, 0, 0, .28); padding: 22px; backdrop-filter: blur(20px); }
label { display: block; margin-bottom: 10px; color: #cbd5e1; font-size: .9rem; font-weight: 650; }
.input-row { display: flex; gap: 10px; }
input { min-width: 0; flex: 1; border: 1px solid #34466d; border-radius: 13px; background: #0a1125; color: #f8fafc; font: inherit; padding: 15px 16px; outline: none; }
input:focus { border-color: #67e8f9; box-shadow: 0 0 0 3px rgba(103, 232, 249, .14); }
button { cursor: pointer; border: 0; border-radius: 12px; background: linear-gradient(135deg, #67e8f9, #818cf8); color: #07111f; font: inherit; font-weight: 800; padding: 0 18px; transition: transform .16s ease, filter .16s ease; }
button:hover { filter: brightness(1.08); transform: translateY(-1px); }
button.secondary { border: 1px solid #34466d; background: #121b34; color: #dbeafe; }
.result { display: none; margin-top: 14px; gap: 10px; align-items: stretch; }
.result.visible { display: flex; }
.result a { min-width: 0; flex: 1; overflow-wrap: anywhere; border: 1px solid #254b5b; border-radius: 12px; background: #071b25; color: #a5f3fc; padding: 14px 16px; text-decoration: none; }
.message { min-height: 24px; margin: 12px 0 0; color: #fda4af; font-size: .9rem; }
.examples, .routes { margin-top: 28px; }
h2 { margin: 0 0 12px; font-size: 1rem; }
.chips { display: flex; flex-wrap: wrap; gap: 8px; }
.chip { border: 1px solid #2b3b5f; border-radius: 999px; background: rgba(15, 28, 54, .7); color: #cbd5e1; padding: 7px 11px; font-size: .82rem; }
.chip.example { cursor: pointer; }
footer { margin-top: 24px; color: #70809e; font-size: .82rem; line-height: 1.6; }
@media (max-width: 680px) { main { padding-top: 42px; } .input-row, .result { flex-direction: column; } button { min-height: 48px; } }
`;

/**
 * Render the single-domain converter page.
 * @param {string} baseUrl Current Xget origin.
 * @returns {string} Complete HTML document.
 */
function renderHomepage(baseUrl) {
  const routeData = JSON.stringify(SUPPORTED_ROUTES);
  const safeBaseUrl = JSON.stringify(baseUrl);
  return `<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="Xget developer infrastructure URL converter">
  <title>Xget · Developer Infrastructure</title>
  <style>${PAGE_STYLES}</style>
</head>
<body>
  <main>
    <div class="eyebrow">Xget / Developer Infrastructure</div>
    <h1>把开发者资源，<br>变成一条更顺的链接。</h1>
    <p class="lead">为 GitHub、npm、PyPI、Hugging Face、容器注册表和 AI API 生成当前 Xget 实例的加速地址。转换在浏览器本地完成，不上传你粘贴的链接。</p>
    <section class="card" aria-labelledby="converter-title">
      <h2 id="converter-title">生成加速链接</h2>
      <form id="converter-form">
        <label for="source-url">粘贴完整链接，或输入带路径的主机地址</label>
        <div class="input-row">
          <input id="source-url" name="source-url" type="url" inputmode="url" autocomplete="off" placeholder="https://github.com/user/repo/releases/..." required>
          <button type="submit">生成链接</button>
        </div>
      </form>
      <div id="message" class="message" role="status" aria-live="polite"></div>
      <div id="result" class="result">
        <a id="result-link" target="_blank" rel="noreferrer"></a>
        <button id="copy-button" class="secondary" type="button">复制</button>
      </div>
    </section>
    <section class="examples">
      <h2>试试这些</h2>
      <div class="chips">
        <button class="chip example" type="button" data-example="https://github.com/xixu-me/xget">GitHub 仓库</button>
        <button class="chip example" type="button" data-example="https://registry.npmjs.org/lodash">npm 包</button>
        <button class="chip example" type="button" data-example="https://pypi.org/simple/requests/">PyPI 包</button>
        <button class="chip example" type="button" data-example="https://ghcr.io/v2/library/alpine/manifests/latest">GHCR 镜像</button>
      </div>
    </section>
    <section class="routes">
      <h2>支持的入口</h2>
      <div id="route-list" class="chips"></div>
    </section>
    <footer>仅代理已列出的开发者资源平台。请遵守上游服务条款、版权要求和 API 使用限制。</footer>
  </main>
  <script>
    const BASE_URL = ${safeBaseUrl};
    const ROUTES = ${routeData};
    const form = document.getElementById('converter-form');
    const input = document.getElementById('source-url');
    const message = document.getElementById('message');
    const result = document.getElementById('result');
    const resultLink = document.getElementById('result-link');
    const copyButton = document.getElementById('copy-button');
    const routeList = document.getElementById('route-list');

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
      resultLink.href = value;
      resultLink.textContent = value;
      result.classList.add('visible');
    }
    form.addEventListener('submit', event => {
      event.preventDefault();
      result.classList.remove('visible');
      try { showResult(convert(input.value)); }
      catch (error) { message.textContent = error.message || '链接转换失败'; }
    });
    copyButton.addEventListener('click', async () => {
      await navigator.clipboard.writeText(resultLink.href);
      copyButton.textContent = '已复制';
      setTimeout(() => { copyButton.textContent = '复制'; }, 1400);
    });
    document.querySelectorAll('[data-example]').forEach(button => button.addEventListener('click', () => {
      input.value = button.dataset.example;
      form.requestSubmit();
    }));
    ROUTES.forEach(route => {
      const chip = document.createElement('span');
      chip.className = 'chip';
      chip.textContent = route.label + ' ' + route.prefix;
      routeList.appendChild(chip);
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
  const headers = new Headers({
    'Cache-Control': 'no-store',
    'Content-Type': 'text/html; charset=utf-8'
  });
  addSecurityHeaders(headers);
  return new Response(renderHomepage(baseUrl), { status: 200, headers });
}
