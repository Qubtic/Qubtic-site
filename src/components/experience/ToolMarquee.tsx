import './ToolMarquee.styles.css';
import { SiFramer, SiNextdotjs, SiNodedotjs, SiPostgresql, SiReact, SiShopify, SiStripe, SiSupabase, SiTailwindcss, SiTypescript, SiVercel, SiWix, SiWordpress, SiWebflow } from 'react-icons/si';

const tools = [
  [SiNextdotjs, 'Next.js'], [SiReact, 'React'], [SiTypescript, 'TypeScript'], [SiNodedotjs, 'Node.js'],
  [SiTailwindcss, 'Tailwind CSS'], [SiPostgresql, 'PostgreSQL'], [SiSupabase, 'Supabase'], [SiShopify, 'Shopify'],
  [SiFramer, 'Framer'], [SiWordpress, 'WordPress'], [SiWix, 'Wix'], [SiWebflow, 'Webflow'], [SiVercel, 'Vercel'], [SiStripe, 'Stripe'],
] as const;

export function ToolMarquee() {
  return (
    <section aria-label="Tools we build with" className="x-tool-marquee-section-1">
      <div className="tool-marquee x-tool-marquee-div-2">
        {/* The list is doubled so the loop has no seam. */}
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1} className="x-tool-marquee-ul-3">
            {tools.map(([Icon, name]) => (
              <li key={name} className="x-tool-marquee-li-4">
                <Icon className="x-tool-marquee-icon-5" aria-hidden="true" />
                {name}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  );
}
