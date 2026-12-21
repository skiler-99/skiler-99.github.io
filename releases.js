// Public metadata only. Keep the version and download together, even when offline.
const studioRelease = (() => {
  const slug = 'skiler-99/Portfolio-Studio';
  const repo = 'https://github.com/' + slug;
  const endpoint = 'https://api.github.com/repos/' + slug + '/releases/latest';
  const key = 'portfolio:latest:' + slug;
  const interval = 5 * 60 * 1000;

  function matches(item) {
    return typeof item?.link === 'string' &&
      item.link.replace(/\/$/, '').toLowerCase() === repo.toLowerCase();
  }

  // Rebuild URLs from the known repository, including when using stored data.
  function resolve(tag, file) {
    if (typeof tag !== 'string' || !/^[\w-][\w.+-]{0,99}$/.test(tag) || tag.includes('..')) return null;
    const ref = encodeURIComponent(tag);
    if (file === null) return {releaseVersion:tag, downloadUrl:repo+'/archive/refs/tags/'+ref+'.zip'};
    if (typeof file !== 'string' || !/^[\w-][\w.+-]*\.zip$/i.test(file)) return null;
    return {releaseVersion:tag, downloadUrl:repo+'/releases/download/'+ref+'/'+encodeURIComponent(file)};
  }

  function select(data) {
    if (data?.draft !== false || data.prerelease !== false || !Array.isArray(data.assets)) return null;
    const tag = data.tag_name;
    if (!resolve(tag, null)) return null;
    const zips = data.assets.filter(asset => asset?.state === 'uploaded' && asset.size > 0 &&
      typeof asset.name === 'string' && /\.zip$/i.test(asset.name));
    const named = zips.find(asset => asset.name.toLowerCase() === ('Portfolio-Studio-'+tag+'.zip').toLowerCase());
    const asset = named || (zips.length === 1 ? zips[0] : null);
    // Without a unique package, GitHub still provides the source ZIP for this tag.
    if (!asset) return {tag, file:null};
    const release = resolve(tag, asset.name);
    if (!release || asset.browser_download_url !== release.downloadUrl) return null;
    return {tag, file:asset.name};
  }

  let current = null, pending = null, nextCheck = 0;
  try {
    const saved = JSON.parse(localStorage.getItem(key));
    if (saved) current = resolve(saved.tag, saved.file);
  } catch { /* Private browsing may block storage. */ }

  async function check() {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 6000);
    try {
      const response = await fetch(endpoint, {
        signal:controller.signal, credentials:'omit', referrerPolicy:'no-referrer', cache:'no-cache'
      });
      if (!response.ok) return;
      const release = select(await response.json());
      if (!release) return;
      current = resolve(release.tag, release.file);
      try { localStorage.setItem(key, JSON.stringify(release)); } catch { /* Keep the in-memory copy. */ }
    } catch { /* Keep the previous release or the saved project defaults. */ }
    finally { clearTimeout(timeout); }
  }

  function refresh() {
    if (pending) return pending;
    if (Date.now() < nextCheck) return Promise.resolve();
    nextCheck = Date.now() + interval;
    pending = check().finally(() => { pending = null; });
    return pending;
  }
  return {matches, refresh, interval, get current(){return current;}};
})();
if (typeof module !== 'undefined') module.exports = studioRelease;
