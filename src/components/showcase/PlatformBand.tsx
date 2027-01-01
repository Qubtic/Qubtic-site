import './PlatformBand.css';
import { SiFramer, SiNextdotjs, SiNodedotjs, SiPostgresql, SiReact, SiShopify, SiStripe, SiSupabase, SiWebflow, SiWix, SiWordpress, SiTypescript } from 'react-icons/si';

const rows = [
  [[SiWordpress, 'WordPress'], [SiShopify, 'Shopify'], [SiWix, 'Wix'], [SiWebflow, 'Webflow'], [SiFramer, 'Framer'], [SiReact, 'React']],
  [[SiNextdotjs, 'Next.js'], [SiTypescript, 'TypeScript'], [SiNodedotjs, 'Node.js'], [SiPostgresql, 'PostgreSQL'], [SiSupabase, 'Supabase'], [SiStripe, 'Stripe']],
] as const;

/** Two rows of platform names that continuously scroll past each other. */
export function PlatformBand() {
  return (
    <div className="pb-wrap">
      <section className="pb" aria-label="Platforms and tools we build with">
        {rows.map((row, r) => (
          <div key={r} className={`pb-row ${r ? 'pb-row--right' : 'pb-row--left'}`}>
            {[0, 1].map((copy) => (
              <ul key={copy} className="pb-set" aria-hidden={copy === 1}>
                {row.map(([Icon, name]) => (
                  <li key={name}><Icon aria-hidden="true" />{name}</li>
                ))}
              </ul>
            ))}
          </div>
        ))}
      </section>
    </div>
  );
}
