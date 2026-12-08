'use client';

import { useState } from 'react';
import { z } from 'zod';
import styles from './viewer.module.css';

const count = z.number().int().nonnegative();
const schema = z.array(z.object({
  since: z.iso.date(), through: z.iso.date(),
  traffic: z.array(z.object({
    path: z.string(), source: z.string(), visits: count, service_visits: count, drafts: count, purchases: count,
    inquiry_groups: z.array(z.array(z.string().regex(/^[a-f0-9]{64}$/))).optional(),
    checkout_visits: count.optional(), submissions: count.optional(), stripe_sessions: count.optional(),
  })),
  heatmaps: z.array(z.object({
    path: z.string(), device: z.string(), metrics: z.record(z.string(), count),
  })),
})).length(1);
type Report = z.infer<typeof schema>[number];

async function digest(ref: string) {
  const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(ref));
  return Array.from(new Uint8Array(bytes), b => b.toString(16).padStart(2, '0')).join('');
}

function Conversions({ traffic }: { traffic: Report['traffic'] }) {
  const [received, setReceived] = useState<Set<string>>();
  const [invalid, setInvalid] = useState(false);
  const current = traffic.every(row => row.inquiry_groups !== undefined);
  const known = new Set(traffic.flatMap(row => row.inquiry_groups?.flat() ?? []));
  async function match(form: HTMLFormElement) {
    const refs = String(new FormData(form).get('refs')).toLowerCase().trim().split(/[\s,]+/);
    if (!refs.every(ref => z.uuid().safeParse(ref).success)) {
      setInvalid(true);
      setReceived(undefined);
      return;
    }
    setReceived(new Set(await Promise.all(refs.map(digest))));
    setInvalid(false);
    form.reset();
  }
  if (!traffic.length) return <p>No attributed activity in this report.</p>;
  return <>
    <p>Each column counts consenting sessions by first page and source. One session can take several actions. Google includes AI search visits when the referrer is Google. Use Search Console for the AI breakdown.</p>
    {current ? <>
      {known.size > 0 && <details>
        <summary>Match received inquiries to email clicks</summary>
        <form onSubmit={event => { event.preventDefault(); void match(event.currentTarget); }}>
          <label htmlFor="refs">Received inquiry references</label>
          <p>Paste only the code inside each [ref …] from a genuine inquiry, one per line. Leave out names, messages and replies. Matching happens in this tab.</p>
          <textarea name="refs" id="refs" required autoComplete="off" spellCheck={false} maxLength={40000} />
          <button>Match references</button>
          {invalid && <p role="alert">Use only the 36-character reference codes.</p>}
          {received && <p role="status">{[...received].filter(ref => known.has(ref)).length} of {received.size} distinct references matched this report.</p>}
        </form>
      </details>}
    </> : <p>Older export. Run the latest report to match inquiries and check live purchases.</p>}
    <div className={styles.scroll} tabIndex={0} role="region" aria-label="Conversion details">
      <table>
        <thead><tr>{['Landing page','Source','Visits','Saw service','Inquiry clicks','Received','Checkout visits','Submitted','Stripe sessions',current ? 'Paid' : 'Legacy purchases'].map(h => <th scope="col" key={h}>{h}</th>)}</tr></thead>
        <tbody>{traffic.map(r => {
          const matches = received && r.inquiry_groups?.filter(group => group.some(ref => received.has(ref))).length;
          return <tr key={r.path + ':' + r.source}>
            <td>{r.path}</td><td>{r.source}</td><td>{r.visits}</td><td>{r.service_visits}</td>
            <td>{r.drafts}</td><td>{matches ?? '—'}</td><td>{r.checkout_visits ?? '—'}</td>
            <td>{r.submissions ?? '—'}</td><td>{r.stripe_sessions ?? '—'}</td><td>{r.purchases}</td>
          </tr>;
        })}</tbody>
      </table>
    </div>
    <small>Received counts sessions matched to the references you supplied. A dash means unverified or unavailable. Checkout activity requires online checkout. {current && 'Paid requires a confirmed live order and excludes refunded orders. Payments arranged by email are outside this count.'}</small>
  </>;
}

export function Insights() {
  const [report, setReport] = useState<Report>();
  const [error, setError] = useState(false);
  const [index, setIndex] = useState(0);
  const metrics = report?.heatmaps[index]?.metrics ?? {};
  const cells = Array.from({ length: 160 }, (_, i) => metrics['cell' + i] ?? 0);
  const peak = Math.max(1, ...cells);
  const actions = Object.entries(metrics).filter(([key]) => !/^(view|cell|reach)/.test(key)).sort((a,b) => b[1]-a[1]);
  function load(text: string) {
    try {
      const [data] = schema.parse(JSON.parse(text));
      setReport(data);
      setIndex(0);
      setError(false);
    } catch { setError(true); }
  }
  return <main className={styles.page}>
    <header><b>Solta Site</b><span>Private report viewer</span></header>
    <h1>Where visitors go</h1>
    {!report ? <>
      <p>Run the 28-day report in the Supabase SQL editor. Choose Export, then Copy as JSON. Paste the result below. Your data stays in this tab and disappears when you refresh.</p>
      <form onSubmit={event => { event.preventDefault(); load(String(new FormData(event.currentTarget).get('data'))); }}>
        <label htmlFor="data">Report data</label>
        <textarea name="data" id="data" required autoComplete="off" spellCheck={false} />
        {error && <p role="alert">Use Copy as JSON on the full Solta Site report result.</p>}
        <button>View report</button>
      </form>
    </> : <>
      <div className={styles.bar}><p>{report.since} to {report.through} · Pacific time · Internal QA excluded</p><button onClick={() => setReport(undefined)}>Clear report</button></div>
      <h2>Search and inquiries</h2>
      <Conversions traffic={report.traffic} />
      <h2>Clicks and scroll depth</h2>
      {!report.heatmaps.length ? <p>No heatmap data in this period. Collection starts with new opt-ins.</p> : <>
        <label htmlFor="segment">Page and screen size</label>
        <select id="segment" value={index} onChange={e => setIndex(Number(e.target.value))}>
          {report.heatmaps.map((m,i) => <option key={i} value={i}>{m.path} · {m.device} · {m.metrics.view ?? 0} views</option>)}
        </select>
        <div className={styles.layout}>
          <section><h3>Click heatmap</h3><p>Top to bottom, left to right. Darker blue means more clicks. Each square covers 5% of the page height.</p>
            <div className={styles.grid}>{cells.map((n,i) => <span key={i}
              title={Math.floor(i/8)*5 + '–' + (Math.floor(i/8)+1)*5 + '% down, column ' + (i%8+1) + ', ' + n + ' clicks'}
              style={{ background: n ? 'rgba(53,79,143,' + (0.16 + 0.84*n/peak) + ')' : '#f3f4f8', color: n/peak > .56 ? '#fff' : '#111318' }}>{n || ''}</span>)}</div>
            <small>{cells.reduce((a,b) => a+b,0)} pointer clicks · Peak {Math.max(...cells)} per square</small>
          </section>
          <section><h3>Page reach</h3><p>How many of {metrics.view ?? 0} page views reached each depth, including the initial screen.</p>
            {[25,50,75,90].map(d => <div className={styles.depth} key={d}><span>{d}%</span><progress max={metrics.view || 1} value={metrics['reach'+d] || 0}/><b>{metrics['reach'+d] || 0}</b></div>)}
            <h3>Click destinations</h3>
            {actions.length ? actions.map(([k,v]) => <div className={styles.row} key={k}><span>{k.replace(/^to:/,'').replace(/^inquiry-/, 'Inquiry · ')}</span><b>{v}</b></div>) : <p>No clicks recorded.</p>}
            <p>Jump means a link within the page. Background means a click outside a recognized control. Keyboard activations count here without a location on the map.</p>
          </section>
        </div>
      </>}
    </>}
  </main>;
}
