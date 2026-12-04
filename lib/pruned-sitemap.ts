import { isPruned } from './approved-pruning';

export function pruneSitemap<Args extends unknown[]>(render: (...args: Args) => Response | Promise<Response>) {
  return async (...args: Args): Promise<Response> => {
    const response = await render(...args);
    if (!response.ok || !response.headers.get('content-type')?.includes('xml')) return response;
    const original = await response.text();
    const filtered = original.replace(/<url(?:\s[^>]*)?>[\s\S]*?<\/url>/g, (record) => {
      const location = record.match(/<loc>([^<]+)<\/loc>/);
      if (!location) return record;
      try {
        const url = new URL(location[1]);
        return url.hostname.replace(/^www\./, '') === 'virtualassistantprovider.com' && isPruned(url.pathname) ? '' : record;
      } catch { return record; }
    });
    const headers = new Headers(response.headers);
    headers.delete('content-length');
    headers.delete('etag');
    return new Response(filtered, { status: response.status, headers });
  };
}
