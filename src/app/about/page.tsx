'use client';
import './page.styles.css';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Gem, Handshake, Target, BookOpen, ArrowUpRight, CheckCircle2, Award, Users, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/Button';

const timeline = [
  {
    year: '2022',
    title: 'Studio Founded',
    description: 'Qubtic was born with a mission to deliver elite digital engineering and design to ambitious brands.',
  },
  {
    year: '2023',
    title: 'First 20 Scale Projects',
    description: 'Expanded into full-stack SaaS engineering, supporting venture-backed startups across 5 countries.',
  },
  {
    year: '2024',
    title: 'Shopify Apps Ecosystem',
    description: 'Launched our dedicated Shopify app division, building automation tools for top-tier e-commerce brands.',
  },
  {
    year: '2025',
    title: 'Framer Plugin Innovations',
    description: 'Became an authorized Framer partner, crafting bespoke interactive templates and developer plugins.',
  },
  {
    year: '2026',
    title: 'Global Delivery Powerhouse',
    description: 'Over 50+ enterprise products shipped worldwide with a 99% client satisfaction benchmark.',
  },
];

const values = [
  {
    icon: Gem,
    title: 'Craft Over Shortcuts',
    description:
      'We obsess over clean code architecture, type safety, sub-second load times, and pixel-precise UI interactions.',
  },
  {
    icon: Handshake,
    title: 'Radical Transparency',
    description:
      'No black boxes or hidden roadblocks. You receive direct access to our engineers, sprint boards, and roadmap demos.',
  },
  {
    icon: Target,
    title: 'Business Metric Focus',
    description:
      'Stunning software is useless if it does not drive revenue, retention, or conversion. We build to generate ROI.',
  },
  {
    icon: BookOpen,
    title: 'Continuous Innovation',
    description:
      'We embrace modern frameworks, edge computing, and AI-accelerated workflows to give your company an unfair advantage.',
  },
];

const team = [
  {
    name: 'Alex Chen',
    role: 'CEO & Solutions Architect',
    bio: '10+ years leading software architecture, previously engineering scalable web systems for global brands.',
    initials: 'AC',
  },
  {
    name: 'Marcus Rivera',
    role: 'Head of Engineering',
    bio: 'Specialist in distributed microservices, TypeScript, Next.js App Router, and Postgres optimizations.',
    initials: 'MR',
  },
  {
    name: 'Sarah Kim',
    role: 'Lead Product Designer',
    bio: 'Award-winning UX/UI designer focused on high-conversion design systems, typography, and micro-interactions.',
    initials: 'SK',
  },
  {
    name: 'James Okafor',
    role: 'Senior Full Stack Lead',
    bio: 'Expert in GraphQL, Shopify App Bridge, automated CI/CD pipelines, and secure API gateways.',
    initials: 'JO',
  },
  {
    name: 'Emily Zhang',
    role: 'Client Delivery Manager',
    bio: 'Agile delivery lead ensuring every project milestone is shipped on time, within scope, and bug-free.',
    initials: 'EZ',
  },
];

export default function AboutPage() {
  return (
    <div className="x-about-page-div-1">
      {/* Background radial glows */}
      <div className="x-about-page-div-2" />
      <div className="x-about-page-div-3" />

      <div className="x-about-page-div-4">

        {/* Split Hero Section featuring Animated about.gif */}
        <div className="x-about-page-div-5">
          <div className="x-about-page-div-6">
            <div className="x-about-page-div-7">
              <span className="x-about-page-span-8" />
              <span className="x-about-page-span-9">
                OUR STORY &amp; MISSION
              </span>
            </div>

            <h1 className="x-about-page-h1-10">
              Engineering Digital Products That <span className="x-about-page-span-11">Move The Needle</span>
            </h1>

            <p className="x-about-page-p-12">
              Qubtic was founded on the belief that extraordinary digital products are built at the intersection of engineering rigor and human-centered design. We help forward-thinking companies launch web apps, SaaS platforms, and custom digital tools that scale effortlessly.
            </p>

            <div className="x-about-page-div-13">
              <Link
                href="/portfolio"
                className="group x-about-page-link-14"
              >
                <span>Explore Our Work</span>
                <ArrowUpRight className="x-about-page-arrow-up-right-15" />
              </Link>
              <Link
                href="/contact"
                className="group x-about-page-link-16"
              >
                <span>Partner With Us</span>
                <ArrowUpRight className="x-about-page-arrow-up-right-15" />
              </Link>
            </div>

            {/* Quick Metrics Bar */}
            <div className="x-about-page-div-17">
              <div className="x-about-page-div-18">
                <div className="x-about-page-div-19">
                  <CheckCircle2 className="x-about-page-check-circle2-20" />
                </div>
                <div>
                  <p className="x-about-page-p-21">50+</p>
                  <p className="x-about-page-p-22">Products Shipped</p>
                </div>
              </div>
              <div className="x-about-page-div-18">
                <div className="x-about-page-div-19">
                  <Users className="x-about-page-check-circle2-20" />
                </div>
                <div>
                  <p className="x-about-page-p-21">100%</p>
                  <p className="x-about-page-p-22">In-House Squad</p>
                </div>
              </div>
              <div className="x-about-page-div-18">
                <div className="x-about-page-div-19">
                  <Award className="x-about-page-check-circle2-20" />
                </div>
                <div>
                  <p className="x-about-page-p-21">99%</p>
                  <p className="x-about-page-p-22">Client Satisfaction</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Animated about.gif Showcase */}
          <div className="x-about-page-div-23">
            <div className="x-about-page-div-24">
              {/* Soft Ambient Radial Glow behind the GIF */}
              <div className="x-about-page-div-25" />
              <div className="x-about-page-div-26" />

              <div className="x-about-page-div-27">
                <Image
                  src="/images/about.gif"
                  alt="About Qubtic Engineering 3D Animation"
                  fill
                  unoptimized
                  priority
                  className="x-about-page-image-28"
                  sizes="(max-width: 768px) 100vw, 460px"
                />
              </div>

              {/* Glassmorphism Badge 1 - Top Right */}
              <div className="x-about-page-div-29">
                <Sparkles className="x-about-page-sparkles-30" />
                <span>Senior Engineering Studio</span>
              </div>

              {/* Glassmorphism Badge 2 - Bottom Left */}
              <div className="x-about-page-div-31">
                <span className="x-about-page-span-32" />
                <span>Modern Web &amp; SaaS Architecture</span>
              </div>
            </div>
          </div>
        </div>

        {/* Mission Statement Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="x-about-page-div-33"
        >
          <div className="x-about-page-div-34" />
          <span className="x-about-page-span-35">
            OUR CORE BELIEF
          </span>
          <p className="x-about-page-p-36">
            {"“Great software shouldn't just look beautiful-it must operate flawlessly, convert visitors into customers, and scale reliably for millions of interactions.”"}
          </p>
        </motion.div>

        {/* Timeline Section */}
        <div className="x-about-page-div-37">
          <div className="x-about-page-div-38">
            <span className="x-about-page-span-39">
              OUR JOURNEY
            </span>
            <h2 className="x-about-page-h2-40">
              How We Grew
            </h2>
          </div>

          <div className="x-about-page-div-41">
            {timeline.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="x-about-page-div-42"
              >
                <div>
                  <span className="x-about-page-span-43">
                    {item.year}
                  </span>
                  <h3 className="x-about-page-h3-44">
                    {item.title}
                  </h3>
                  <p className="x-about-page-p-45">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Core Values Section */}
        <div className="x-about-page-div-37">
          <div className="x-about-page-div-38">
            <span className="x-about-page-span-39">
              HOW WE OPERATE
            </span>
            <h2 className="x-about-page-h2-40">
              Our Core Principles
            </h2>
          </div>

          <div className="x-about-page-div-46">
            {values.map((val, idx) => {
              const Icon = val.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="x-about-page-div-47"
                >
                  <div className="x-about-page-div-48">
                    <Icon className="x-about-page-icon-49" />
                  </div>
                  <div>
                    <h3 className="x-about-page-h3-50">
                      {val.title}
                    </h3>
                    <p className="x-about-page-p-51">
                      {val.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Team Section */}
        <div className="x-about-page-div-37">
          <div className="x-about-page-div-38">
            <span className="x-about-page-span-39">
              THE SQUAD
            </span>
            <h2 className="x-about-page-h2-40">
              Leadership &amp; Engineering
            </h2>
          </div>

          <div className="x-about-page-div-52">
            {team.map((member, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="x-about-page-div-53"
              >
                <div className="x-about-page-div-54">
                  {member.initials}
                </div>
                <h3 className="x-about-page-h3-55">
                  {member.name}
                </h3>
                <p className="x-about-page-p-56">
                  {member.role}
                </p>
                <p className="x-about-page-p-45">
                  {member.bio}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA Footer Block */}
        <div className="x-about-page-div-57">
          <h3 className="x-about-page-h3-58">
            Let&apos;s Build Your Next Digital Solution
          </h3>
          <p className="x-about-page-p-59">
            Tell us about your roadmap, timeline, and goals. We respond within 24 business hours.
          </p>
          <Button href="/contact" variant="forest" size="lg">
            <span>Get in Touch with Our Team</span>
            <ArrowUpRight className="x-about-page-arrow-up-right-60" />
          </Button>
        </div>
      </div>
    </div>
  );
}
