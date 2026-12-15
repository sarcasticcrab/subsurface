import type { ReactNode } from "react";
import { StepDone } from "./Progress";

/** Shared building blocks for the Build, Deploy and Terms pages. Styles live in landing.css (.g-*). */

export function Rule() {
  return <hr className="g-rule" />;
}

/** "Staying safe" → "staying-safe", for jump links. */
export const slug = (s: string) => s.toLowerCase().replace(/[’']/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export function Section({ label, sub, children, id }: { label: ReactNode; sub?: ReactNode; children: ReactNode; id?: string }) {
  return (
    <section className="g-section" id={id ?? (typeof label === "string" ? slug(label) : undefined)}>
      <h2 className="g-label">
        {label}
        {sub && <small>{sub}</small>}
      </h2>
      <div className="g-content">{children}</div>
    </section>
  );
}

/** A short list of jump links to each section, so people can see the whole guide at a glance and go straight to a part. */
export function OnThisPage({ items }: { items: string[] }) {
  return (
    <nav className="g-toc" aria-label="On this page">
      <p className="g-toc__title">On this page</p>
      <ol>
        {items.map((label) => (
          <li key={label}>
            <a href={`#${slug(label)}`}>{label}</a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function Block({ title, children }: { title?: ReactNode; children: ReactNode }) {
  return (
    <div className="g-body">
      {title && <h3 className="g-h3">{title}</h3>}
      {children}
    </div>
  );
}

export function Step({ num, title, children }: { num: string; title: string; children: ReactNode }) {
  const id = `step-${num}-${slug(title)}`;
  return (
    <div className="g-step g-body" id={id} data-title={`Step ${num}, ${title.charAt(0).toLowerCase()}${title.slice(1)}`}>
      <span className="g-step-num" aria-hidden="true">{num}</span>
      <h3 className="g-step-title">
        <span className="sr-only">Step {num}: </span>
        {title}
      </h3>
      <div className="g-step-body">
        {children}
        <StepDone id={id} title={`Step ${num}, ${title}`} />
      </div>
    </div>
  );
}

/**
 * "Before you start": the whole task at a glance (how long, how hard, what you need, where you can stop) so nobody
 * has to read the entire guide to find out if they can do it today.
 */
export function BeforeYouStart({ facts, need, stops, needTitle = "You’ll need", stopsTitle = "Good places to stop" }: { facts: [string, string][]; need: string[]; stops: string[]; needTitle?: string; stopsTitle?: string }) {
  return (
    <section className="g-start" aria-labelledby="g-start-title">
      <h2 className="g-start__title" id="g-start-title">At a glance</h2>
      <dl className="g-start__facts">
        {facts.map(([k, v]) => (
          <div key={k}>
            <dt>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
      <div className="g-start__cols">
        <div>
          <h3>{needTitle}</h3>
          <ul>{need.map((n) => <li key={n}>{n}</li>)}</ul>
        </div>
        <div>
          <h3>{stopsTitle}</h3>
          <ul>{stops.map((n) => <li key={n}>{n}</li>)}</ul>
        </div>
      </div>
    </section>
  );
}

/** Hand-lettered note card. tone "warn" is amber for safety, "calm" is for tips. */
export function Note({ title, tone = "warn", children }: { title: string; tone?: "warn" | "calm"; children: ReactNode }) {
  return (
    <aside className={`g-note${tone === "calm" ? " g-note--calm" : ""}`}>
      <h4>{title}</h4>
      {children}
    </aside>
  );
}

export function Code({ children }: { children: ReactNode }) {
  return <pre className="g-code">{children}</pre>;
}

export function Diagram({ label, children }: { label: string; children: ReactNode }) {
  return (
    <figure className="g-diagram" role="img" aria-label={label}>
      {children}
    </figure>
  );
}

export function Ext({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a className="g-link" href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

export type Part = { item: string; cost: string; note: ReactNode };

export function PartsTable({ parts }: { parts: Part[] }) {
  return (
    <table className="g-table">
      <thead>
        <tr>
          <th>Part</th>
          <th>Roughly</th>
          <th>Where to get it, and why</th>
        </tr>
      </thead>
      <tbody>
        {parts.map((p) => (
          <tr key={p.item}>
            <td className="item">{p.item}</td>
            <td className="cost">{p.cost}</td>
            <td className="note">{p.note}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function Specs({ rows }: { rows: [string, string][] }) {
  return (
    <dl className="g-specs">
      {rows.map(([k, v]) => (
        <div key={k}>
          <dt>{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  );
}
