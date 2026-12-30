import { SiFigma, SiFramer, SiNextdotjs, SiNodedotjs, SiPostgresql, SiReact, SiShopify, SiStripe, SiSupabase, SiTailwindcss, SiTypescript, SiVercel } from 'react-icons/si';

const tools = [
  [SiNextdotjs, 'Next.js'], [SiReact, 'React'], [SiTypescript, 'TypeScript'], [SiNodedotjs, 'Node.js'],
  [SiTailwindcss, 'Tailwind CSS'], [SiPostgresql, 'PostgreSQL'], [SiSupabase, 'Supabase'], [SiShopify, 'Shopify'],
  [SiFramer, 'Framer'], [SiFigma, 'Figma'], [SiVercel, 'Vercel'], [SiStripe, 'Stripe'],
] as const;

export function ToolMarquee() {
  return (
    <section aria-label="Tools we build with" className="overflow-hidden py-6 [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
      <div className="tool-marquee flex w-max">
        {/* The list is doubled so the loop has no seam. */}
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0 gap-3 pr-3">
            {tools.map(([Icon, name]) => (
              <li key={name} className="flex items-center gap-2.5 rounded-full border border-[#164E33]/15 bg-white/70 px-5 py-2.5 text-sm font-semibold text-[#164E33]">
                <Icon className="h-4 w-4" aria-hidden="true" />
                {name}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  );
}
