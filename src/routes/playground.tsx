import { createFileRoute } from '@tanstack/react-router';
import { useState } from 'react';
import { Check, Copy, Search, ChevronLeft, ChevronRight, ExternalLink, Settings } from 'lucide-react';
import { SiteLayout } from '@/components/site-layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { playgroundApps } from '@/lib/playground-data';
import { GtaCountdown } from '@/components/gta-countdown';

export const Route = createFileRoute('/playground')({
  head: () => ({ meta: [
    { title: 'Playground — MCP Directory | LACZEK' },
    { name: 'description', content: 'Browse the LACZEK app directory with official MCP server endpoints and provider documentation.' },
    { property: 'og:title', content: 'LACZEK Playground — MCP Directory' },
    { property: 'og:description', content: 'App directory, official MCP server links and provider documentation.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: Playground,
});

function Playground() {
  const [query, setQuery] = useState('');
  const [onlyServers, setOnlyServers] = useState(false);
  const [page, setPage] = useState(0);
  const [copied, setCopied] = useState('');
  const [dnsCopied, setDnsCopied] = useState(false);
  const [error, setError] = useState('');
  const [tab, setTab] = useState<'mcp' | 'dns' | 'gta'>('mcp');
  const filtered = playgroundApps.filter(app => (!onlyServers || app.endpoint) && app.name.toLowerCase().includes(query.toLowerCase()));
  const pages = Math.max(1, Math.ceil(filtered.length / 48));
  const currentPage = Math.min(page, pages - 1);
  async function copy(url: string) {
    try { await navigator.clipboard.writeText(url); setCopied(url); setError(''); }
    catch { setError('Copy unavailable. Select the link to copy it.'); }
  }
  async function copyDns() {
    try {
      await navigator.clipboard.writeText('dns.adguard-dns.com');
      setDnsCopied(true);
      setError('');
    } catch {
      setError('Copy unavailable. Select dns.adguard-dns.com and copy it manually.');
    }
  }
  function openPrivateDnsSettings() {
    if (!/Android/i.test(navigator.userAgent)) {
      window.open('https://support.google.com/android/answer/9654714', '_blank', 'noopener,noreferrer');
      return;
    }

    const fallback = encodeURIComponent('https://support.google.com/android/answer/9654714');
    window.location.href = `intent:#Intent;action=android.settings.WIRELESS_SETTINGS;S.browser_fallback_url=${fallback};end`;
  }
  return <SiteLayout>
    <section className="px-5 py-14 md:px-8">
      <p className="eyebrow">LACZEK / Playground</p>
      <h1 className="mt-4 text-5xl md:text-7xl">Playground</h1>
      <div role="tablist" className="sticky top-16 z-20 mt-6 flex gap-2 overflow-x-auto bg-background/90 py-3 backdrop-blur">
        {([['mcp','MCP Servers'],['dns','Website DNS'],['gta','GTA VI']] as const).map(([id,label]) => <button key={id} role="tab" aria-selected={tab===id} onClick={() => setTab(id)} className={`shrink-0 rounded-full border px-4 py-2 text-sm transition-colors ${tab===id ? 'border-primary bg-primary text-primary-foreground' : 'border-border text-foreground hover:border-primary/60'}`}>{label}</button>)}
      </div>
      {tab === 'gta' && <section className="mt-8 rounded-lg border border-border bg-card p-6"><p className="eyebrow">GTA VI · Countdown</p><div className="mt-4"><GtaCountdown /></div></section>}
      {tab === 'dns' && <section aria-labelledby="private-dns-title" className="mt-8 rounded-lg border border-border bg-card p-5 md:p-6">
        <div className="flex items-start gap-3">
          <div className="grid h-10 w-10 shrink-0 place-items-center rounded-md bg-secondary"><Settings className="h-5 w-5" /></div>
          <div className="min-w-0 flex-1">
            <p className="eyebrow">ANDROID · PRIVATE DNS</p>
            <h2 id="private-dns-title" className="mt-1 text-xl font-semibold">Set up AdGuard DNS</h2>
            <p className="mt-2 text-sm text-muted-foreground">Copy this provider hostname first. Then open Android Private DNS settings and paste it under “Private DNS provider hostname”.</p>
            <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
              <code className="min-w-0 flex-1 select-all break-all rounded-md border border-border bg-background px-4 py-3 text-sm">dns.adguard-dns.com</code>
              <Button type="button" variant="outline" className="shrink-0" onClick={copyDns}>{dnsCopied ? <Check className="mr-2 h-4 w-4" /> : <Copy className="mr-2 h-4 w-4" />}{dnsCopied ? 'Copied' : 'Copy DNS'}</Button>
            </div>
            <button type="button" onClick={openPrivateDnsSettings} className="mt-3 inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 sm:w-auto">
              <Settings className="h-4 w-4" /> Open Private DNS Settings
            </button>
            <p className="mt-3 text-xs text-muted-foreground">This opens your phone's network settings. Then tap Network &amp; internet → Private DNS. Paste the hostname and save it yourself.</p>
          </div>
        </div>
      </section>}
      {tab === 'mcp' && <>
      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="relative flex-1"><Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" /><Input aria-label="Search apps" placeholder="Search apps" className="h-10 pl-10" value={query} onChange={event => { setQuery(event.target.value); setPage(0); }} /></div>
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={onlyServers} onChange={event => { setOnlyServers(event.target.checked); setPage(0); }} />Verified endpoints only</label>
      </div>
      <div className="mt-5 flex flex-wrap justify-between gap-2 text-xs text-muted-foreground"><span>{filtered.length.toLocaleString()} entries</span><span>Your 180 listed entries first · PDF extras follow</span></div>
      <p className="mt-2 text-xs text-muted-foreground">Hosted addresses, setup guides and community projects are labeled separately.</p>
      <p role="status" className="mt-2 text-sm text-mcp-link">{error || (copied ? 'Link copied' : '')}</p>
      <div className="mt-5 grid gap-3 md:grid-cols-2">
        {filtered.slice(currentPage * 48, (currentPage + 1) * 48).map(app => <article key={app.id || app.name} className="min-w-0 rounded-md border border-border bg-card p-5">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 shrink-0 place-items-center rounded-md bg-secondary">{app.logo ? <img src={app.logo} alt={`${app.name} logo`} className="h-6 w-6 object-contain" loading="lazy" /> : <span aria-label={`${app.name} name mark`} className="text-xs font-semibold">{app.name.replace(/[^a-zA-Z0-9]/g, '').slice(0, 2).toUpperCase()}</span>}</div>
            <span className="min-w-0 break-words text-lg font-semibold">{app.name}</span>
          </div>
          {app.endpoint || app.docs ? <>
            <p className="mt-4 text-xs text-muted-foreground">{app.endpoint ? 'Hosted MCP endpoint' : app.kind === 'community' ? 'Community MCP setup' : app.kind === 'discovery' ? 'MCP search · not verified' : app.kind === 'client' ? 'MCP client / integration guide · not a server' : app.kind === 'directory' ? 'Provider directory · specific server not verified' : 'MCP setup documentation'}</p>
            <div className="mt-2 flex items-start gap-2"><a href={app.endpoint || app.docs} target="_blank" rel="noreferrer" className="min-w-0 flex-1 select-text break-all text-sm text-mcp-link underline underline-offset-4">{app.endpoint || app.docs}</a><Button variant="ghost" size="icon" aria-label={`Copy ${app.name} MCP link`} title={`Copy ${app.name} MCP link`} onClick={() => copy(app.endpoint || app.docs || '')}>{copied === (app.endpoint || app.docs) ? <Check /> : <Copy />}</Button></div>
            {app.endpoint && app.docs && <a href={app.docs} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-1 text-xs text-muted-foreground underline underline-offset-4">Official documentation<ExternalLink className="h-3 w-3" /></a>}
          </> : <p className="mt-4 text-xs text-muted-foreground">Endpoint not verified</p>}
        </article>)}
      </div>
      {filtered.length === 0 && <p className="py-12 text-center text-muted-foreground">No matching apps</p>}
      {pages > 1 && <div className="mt-8 flex items-center justify-center gap-4"><Button variant="outline" size="icon" aria-label="Previous page" disabled={currentPage === 0} onClick={() => setPage(currentPage - 1)}><ChevronLeft /></Button><span className="text-sm">{currentPage + 1} / {pages}</span><Button variant="outline" size="icon" aria-label="Next page" disabled={currentPage + 1 >= pages} onClick={() => setPage(currentPage + 1)}><ChevronRight /></Button></div>}
      </>}
    </section>
  </SiteLayout>;
}