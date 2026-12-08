import type { ReactNode } from 'react';
import Link from '@/components/site-link';
import './actor-guide.css';

type GuideProps = {
  label: string;
  title: ReactNode;
  children: ReactNode;
  sections: [string, string][];
};

export function GuideIntro({ label, title, children, sections }: GuideProps) {
  return (
    <header className="band">
      <div className="wrap guide-intro">
        <div>
          <p className="guide-label">{label}</p>
          <h1>{title}</h1>
          <p className="lead">{children}</p>
        </div>
        <nav aria-label="In this guide">
          <h2>In this guide</h2>
          <ol>
            {sections.map(([id, name]) => (
              <li key={id}><a href={`#${id}`}>{name}<span aria-hidden="true">↓</span></a></li>
            ))}
          </ol>
          <Link className="link" href="/actor-website-design">Explore our $499 actor website <span aria-hidden="true">→</span></Link>
        </nav>
      </div>
    </header>
  );
}

export function GuideComparison({ headings, rows, label }: {
  headings: string[];
  rows: string[][];
  label: string;
}) {
  return (
    <table className="guide-table" aria-label={label}>
      <thead>
        <tr>{headings.map(heading => <th scope="col" key={heading}>{heading}</th>)}</tr>
      </thead>
      <tbody>
        {rows.map(([feature, ...values]) => (
          <tr key={feature}>
            <th scope="row">{feature}</th>
            {values.map((value, i) => (
              <td key={headings[i + 1]}>
                <span aria-hidden="true">{headings[i + 1]}</span>{value}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
