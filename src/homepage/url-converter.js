/**
 * Xget homepage URL conversion rules.
 *
 * The converter is intentionally allowlisted. Xget is not a generic open proxy;
 * only platforms present in this table are converted into acceleration URLs.
 */

/** A supported upstream-to-Xget route. */
/** @typedef {{ host: string, label: string, prefix: string }} HomepageRoute */

/** @type {HomepageRoute[]} */
export const SUPPORTED_ROUTES = [
  { host: 'github.com', label: 'GitHub', prefix: '/gh/' },
  { host: 'gist.github.com', label: 'GitHub Gist', prefix: '/gist/' },
  { host: 'gitlab.com', label: 'GitLab', prefix: '/gl/' },
  { host: 'gitea.com', label: 'Gitea', prefix: '/gitea/' },
  { host: 'codeberg.org', label: 'Codeberg', prefix: '/codeberg/' },
  { host: 'sourceforge.net', label: 'SourceForge', prefix: '/sf/' },
  { host: 'android.googlesource.com', label: 'AOSP', prefix: '/aosp/' },
  { host: 'huggingface.co', label: 'Hugging Face', prefix: '/hf/' },
  { host: 'civitai.com', label: 'Civitai', prefix: '/civitai/' },
  { host: 'registry.npmjs.org', label: 'npm', prefix: '/npm/' },
  { host: 'pypi.org', label: 'PyPI', prefix: '/pypi/' },
  { host: 'repo.anaconda.com', label: 'conda', prefix: '/conda/' },
  { host: 'conda.anaconda.org', label: 'conda community', prefix: '/conda/community/' },
  { host: 'repo1.maven.org', label: 'Maven Central', prefix: '/maven/' },
  { host: 'downloads.apache.org', label: 'Apache', prefix: '/apache/' },
  { host: 'plugins.gradle.org', label: 'Gradle', prefix: '/gradle/' },
  { host: 'rubygems.org', label: 'RubyGems', prefix: '/rubygems/' },
  { host: 'cran.r-project.org', label: 'CRAN', prefix: '/cran/' },
  { host: 'www.cpan.org', label: 'CPAN', prefix: '/cpan/' },
  { host: 'tug.ctan.org', label: 'CTAN', prefix: '/ctan/' },
  { host: 'proxy.golang.org', label: 'Go Modules', prefix: '/golang/' },
  { host: 'api.nuget.org', label: 'NuGet', prefix: '/nuget/' },
  { host: 'crates.io', label: 'Rust Crates', prefix: '/crates/' },
  { host: 'repo.packagist.org', label: 'Packagist', prefix: '/packagist/' },
  { host: 'dl.flathub.org', label: 'Flathub', prefix: '/flathub/' },
  { host: 'deb.debian.org', label: 'Debian', prefix: '/debian/' },
  { host: 'archive.ubuntu.com', label: 'Ubuntu', prefix: '/ubuntu/' },
  { host: 'mirrors.kernel.org', label: 'Fedora', prefix: '/fedora/' },
  { host: 'download.rockylinux.org', label: 'Rocky Linux', prefix: '/rocky/' },
  { host: 'download.opensuse.org', label: 'openSUSE', prefix: '/opensuse/' },
  { host: 'geo.mirror.pkgbuild.com', label: 'Arch Linux', prefix: '/arch/' },
  { host: 'arxiv.org', label: 'arXiv', prefix: '/arxiv/' },
  { host: 'f-droid.org', label: 'F-Droid', prefix: '/fdroid/' },
  { host: 'updates.jenkins.io', label: 'Jenkins', prefix: '/jenkins/' },
  { host: 'registry-1.docker.io', label: 'Docker Hub', prefix: '/cr/docker/' },
  { host: 'docker.io', label: 'Docker Hub', prefix: '/cr/docker/' },
  { host: 'quay.io', label: 'Quay.io', prefix: '/cr/quay/' },
  { host: 'gcr.io', label: 'Google Container Registry', prefix: '/cr/gcr/' },
  { host: 'mcr.microsoft.com', label: 'Microsoft Container Registry', prefix: '/cr/mcr/' },
  { host: 'public.ecr.aws', label: 'Amazon ECR', prefix: '/cr/ecr/' },
  { host: 'ghcr.io', label: 'GitHub Container Registry', prefix: '/cr/ghcr/' },
  { host: 'registry.gitlab.com', label: 'GitLab Registry', prefix: '/cr/gitlab/' },
  { host: 'registry.redhat.io', label: 'Red Hat Registry', prefix: '/cr/redhat/' },
  { host: 'container-registry.oracle.com', label: 'Oracle Registry', prefix: '/cr/oracle/' },
  { host: 'docker.cloudsmith.io', label: 'Cloudsmith', prefix: '/cr/cloudsmith/' },
  {
    host: 'registry.digitalocean.com',
    label: 'DigitalOcean Registry',
    prefix: '/cr/digitalocean/'
  },
  { host: 'projects.registry.vmware.com', label: 'VMware Registry', prefix: '/cr/vmware/' },
  { host: 'registry.k8s.io', label: 'Kubernetes Registry', prefix: '/cr/k8s/' },
  { host: 'registry.heroku.com', label: 'Heroku Registry', prefix: '/cr/heroku/' },
  { host: 'registry.suse.com', label: 'SUSE Registry', prefix: '/cr/suse/' },
  { host: 'registry.opensuse.org', label: 'openSUSE Registry', prefix: '/cr/opensuse/' },
  { host: 'registry.gitpod.io', label: 'Gitpod Registry', prefix: '/cr/gitpod/' },
  { host: 'api.openai.com', label: 'OpenAI', prefix: '/ip/openai/' },
  { host: 'api.anthropic.com', label: 'Anthropic', prefix: '/ip/anthropic/' },
  { host: 'generativelanguage.googleapis.com', label: 'Gemini', prefix: '/ip/gemini/' },
  { host: 'aiplatform.googleapis.com', label: 'Vertex AI', prefix: '/ip/vertexai/' },
  { host: 'api.cohere.ai', label: 'Cohere', prefix: '/ip/cohere/' },
  { host: 'api.mistral.ai', label: 'Mistral AI', prefix: '/ip/mistralai/' },
  { host: 'api.x.ai', label: 'xAI', prefix: '/ip/xai/' },
  { host: 'models.github.ai', label: 'GitHub Models', prefix: '/ip/githubmodels/' },
  { host: 'integrate.api.nvidia.com', label: 'NVIDIA API', prefix: '/ip/nvidiaapi/' },
  { host: 'api.perplexity.ai', label: 'Perplexity', prefix: '/ip/perplexity/' },
  { host: 'api.groq.com', label: 'Groq', prefix: '/ip/groq/' },
  { host: 'router.huggingface.co', label: 'HF Inference', prefix: '/ip/huggingface/' },
  { host: 'api.together.xyz', label: 'Together', prefix: '/ip/together/' },
  { host: 'api.replicate.com', label: 'Replicate', prefix: '/ip/replicate/' },
  { host: 'api.fireworks.ai', label: 'Fireworks', prefix: '/ip/fireworks/' },
  { host: 'api.studio.nebius.ai', label: 'Nebius', prefix: '/ip/nebius/' },
  { host: 'api.jina.ai', label: 'Jina', prefix: '/ip/jina/' },
  { host: 'api.voyageai.com', label: 'Voyage AI', prefix: '/ip/voyageai/' },
  { host: 'fal.run', label: 'Fal AI', prefix: '/ip/falai/' },
  { host: 'api.novita.ai', label: 'Novita', prefix: '/ip/novita/' },
  { host: 'ai.burncloud.com', label: 'Burncloud', prefix: '/ip/burncloud/' },
  { host: 'openrouter.ai', label: 'OpenRouter', prefix: '/ip/openrouter/' },
  { host: 'api.poe.com', label: 'Poe', prefix: '/ip/poe/' },
  { host: 'api.featherless.ai', label: 'Featherless AI', prefix: '/ip/featherlessai/' },
  { host: 'api.hyperbolic.xyz', label: 'Hyperbolic', prefix: '/ip/hyperbolic/' }
];

/**
 * Normalize a hostname for exact allowlist matching.
 * @param {string} hostname Hostname to normalize.
 * @returns {string} The normalized hostname.
 */
function normalizeHostname(hostname) {
  return hostname.toLowerCase().replace(/^www\./, '');
}

/**
 * Parse a user-entered URL, allowing the scheme to be omitted.
 * @param {string} input User-entered URL.
 * @returns {URL} The parsed source URL.
 */
function parseInputUrl(input) {
  const value = input.trim();
  if (!value) throw new Error('请输入需要加速的链接');
  return new URL(/^[a-z][a-z\d+.-]*:\/\//i.test(value) ? value : `https://${value}`);
}

/**
 * Convert one supported upstream URL into an Xget URL.
 * @param {string} input The user-entered source URL.
 * @param {string} baseUrl The current Xget origin.
 * @returns {{ ok: true, url: string, route: HomepageRoute } | { ok: false, error: string }} Conversion result.
 */
export function convertUrl(input, baseUrl) {
  let source;
  let base;
  try {
    source = parseInputUrl(input);
    base = new URL(baseUrl);
  } catch {
    return { ok: false, error: '请输入合法的 http:// 或 https:// 链接' };
  }

  if (!['http:', 'https:'].includes(source.protocol)) {
    return { ok: false, error: '只支持 http:// 或 https:// 链接' };
  }
  if (source.username || source.href.includes('@')) {
    return { ok: false, error: '链接中不能包含用户名或密码' };
  }

  const baseHostname = normalizeHostname(base.hostname);
  const sourceHostname = normalizeHostname(source.hostname);
  if (sourceHostname === baseHostname) {
    return {
      ok: true,
      url: source.toString(),
      route: { host: baseHostname, label: '当前 Xget', prefix: '/' }
    };
  }

  const route = SUPPORTED_ROUTES.find(item => item.host === sourceHostname);
  if (!route) {
    return { ok: false, error: `暂不支持 ${sourceHostname}，请使用支持列表中的平台` };
  }
  if (source.pathname === '/' && !source.search) {
    return { ok: false, error: '请粘贴具体的文件、仓库、包或 API 链接' };
  }

  const target = new URL(`${route.prefix}${source.pathname.replace(/^\//, '')}`, base);
  target.search = source.search;
  target.hash = source.hash;
  return { ok: true, url: target.toString(), route };
}
