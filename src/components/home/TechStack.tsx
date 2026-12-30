'use client';
import './TechStack.styles.css';

import { motion } from 'framer-motion';
import { TechIcon } from '@/components/ui/TechIcon';

const technologies = [
  'Next.js', 'React', 'TypeScript', 'Node.js',
  'Tailwind CSS', 'PostgreSQL', 'Prisma', 'Shopify',
  'Framer', 'Figma', 'Vercel', 'AWS', 'Stripe', 'Supabase'
];

export default function TechStack() {
  return (
    <section className="x-tech-stack-section-1">
      <div className="x-tech-stack-div-2">
        <motion.div
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          className="x-tech-stack-div-3"
        >
          <h2 className="x-tech-stack-h2-4">
            Technologies We Love
          </h2>
        </motion.div>

        <div className="x-tech-stack-div-5">
          {technologies.map((tech) => (
            <motion.div
              key={tech}
              initial={false}
              animate={{ opacity: 1, scale: 1 }}
              className="x-tech-stack-div-6"
            >
              <div className="group x-tech-stack-div-7">
                <TechIcon name={tech} className="x-tech-stack-tech-icon-8" />
                <span className="x-tech-stack-span-9">
                  {tech}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
