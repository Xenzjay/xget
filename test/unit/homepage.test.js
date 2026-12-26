import { describe, expect, it } from 'vitest';

import { convertUrl } from '../../src/homepage/url-converter.js';
import worker from '../../src/index.js';

/** @type {ExecutionContext} */
const executionContext = {
  waitUntil() {},
  passThroughOnException() {}
};

describe('homepage URL converter', () => {
  it('converts GitHub URLs', () => {
    expect(
      convertUrl('https://github.com/microsoft/vscode/archive/main.zip', 'https://xget.example')
    ).toMatchObject({ ok: true, url: 'https://xget.example/gh/microsoft/vscode/archive/main.zip' });
  });

  it('accepts a host without a scheme', () => {
    expect(convertUrl('registry.npmjs.org/lodash', 'https://xget.example')).toMatchObject({
      ok: true,
      url: 'https://xget.example/npm/lodash'
    });
  });

  it('uses the community conda prefix', () => {
    expect(
      convertUrl(
        'https://conda.anaconda.org/conda-forge/linux-64/repodata.json',
        'https://xget.example'
      )
    ).toMatchObject({
      ok: true,
      url: 'https://xget.example/conda/community/conda-forge/linux-64/repodata.json'
    });
  });

  it('converts container and AI routes', () => {
    expect(
      convertUrl('https://ghcr.io/v2/library/alpine/manifests/latest', 'https://xget.example')
    ).toMatchObject({
      ok: true,
      url: 'https://xget.example/cr/ghcr/v2/library/alpine/manifests/latest'
    });
    expect(
      convertUrl('https://api.openai.com/v1/models?limit=1', 'https://xget.example')
    ).toMatchObject({ ok: true, url: 'https://xget.example/ip/openai/v1/models?limit=1' });
  });

  it('rejects unsupported hosts and embedded credentials', () => {
    expect(convertUrl('https://example.com/file.zip', 'https://xget.example')).toMatchObject({
      ok: false
    });
    expect(
      convertUrl(`https://user:${'secret'}@example.com/org/repo`, 'https://xget.example')
    ).toMatchObject({ ok: false });
  });

  it('serves the converter at the root path', async () => {
    const response = await worker.fetch(new Request('https://xget.example/'), {}, executionContext);
    const body = await response.text();

    expect(response.status).toBe(200);
    expect(response.headers.get('Content-Type')).toContain('text/html');
    expect(response.headers.get('Cache-Control')).toBe('no-store');
    expect(response.headers.get('Content-Security-Policy')).toContain("style-src 'nonce-");
    expect(response.headers.get('Content-Security-Policy')).toContain("script-src 'nonce-");
    expect(body).toContain('生成加速链接');
    expect(body).toContain('支持的入口');
    expect(response.headers.get('Location')).toBeNull();
  });
});
