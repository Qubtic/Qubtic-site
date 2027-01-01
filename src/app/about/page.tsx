'use client';
import './page.styles.css';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Gem, Handshake, Target, BookOpen, ArrowUpRight, CheckCircle2, Award, Users, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/Button';

const ownWork = [
  { label: 'Real estate', title: 'Qubtic Estate', description: 'Our own CRM for property businesses: customers, site visits, sales, commissions and teams.' },
  { label: 'Framer', title: 'Plugins and a template', description: 'We have published Framer plugins and a template on the Framer Marketplace.' },
  { label: 'Wix', title: 'Wix app', description: 'We have published our own app for Wix websites.' },
];

const values = [
  { icon: Gem, title: 'Quality work', description: 'We write tidy code and test on phones and computers before we hand anything over.' },
  { icon: Handshake, title: 'Honest advice', description: 'We tell you what you need and what you do not, and we do not promise results no one can guarantee.' },
  { icon: Target, title: 'Your goals first', description: 'Every feature should help you win customers, save time or serve people better.' },
  { icon: BookOpen, title: 'Plain language', description: 'We explain our work without jargon, so you can make decisions with confidence.' },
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
                ABOUT QUBTIC
              </span>
            </div>

            <h1 className="x-about-page-h1-10">
              Software that helps <span className="x-about-page-span-11">businesses grow</span>
            </h1>

            <p className="x-about-page-p-12">
              Qubtic builds websites, web and mobile apps, CRM and ERP systems and automations. We also help businesses get found through SEO and marketing. We make our own products too, so we know what it takes to run one.
            </p>

            <div className="x-about-page-div-13">
              <Link
                href="/portfolio"
                className="group x-about-page-link-14"
              >
                <span>See our work</span>
                <ArrowUpRight className="x-about-page-arrow-up-right-15" />
              </Link>
              <Link
                href="/contact"
                className="group x-about-page-link-16"
              >
                <span>Contact us</span>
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
                  <p className="x-about-page-p-21">Framer</p>
                  <p className="x-about-page-p-22">Published plugins</p>
                </div>
              </div>
              <div className="x-about-page-div-18">
                <div className="x-about-page-div-19">
                  <Users className="x-about-page-check-circle2-20" />
                </div>
                <div>
                  <p className="x-about-page-p-21">Wix</p>
                  <p className="x-about-page-p-22">Published app</p>
                </div>
              </div>
              <div className="x-about-page-div-18">
                <div className="x-about-page-div-19">
                  <Award className="x-about-page-check-circle2-20" />
                </div>
                <div>
                  <p className="x-about-page-p-21">Estate</p>
                  <p className="x-about-page-p-22">Our own CRM</p>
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
                  alt="Animated illustration of Qubtic at work"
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
                <span>Software studio</span>
              </div>

              {/* Glassmorphism Badge 2 - Bottom Left */}
              <div className="x-about-page-div-31">
                <span className="x-about-page-span-32" />
                <span>Websites, apps and systems</span>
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
            WHAT WE BELIEVE
          </span>
          <p className="x-about-page-p-36">
            {"Good software should be easy to use, work reliably and earn its place in your business."}
          </p>
        </motion.div>

        {/* Timeline Section */}
        <div className="x-about-page-div-37">
          <div className="x-about-page-div-38">
            <span className="x-about-page-span-39">
              OUR OWN PRODUCTS
            </span>
            <h2 className="x-about-page-h2-40">
              What we have built
            </h2>
          </div>

          <div className="x-about-page-div-41">
            {ownWork.map((item, idx) => (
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
                    {item.label}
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
              HOW WE WORK
            </span>
            <h2 className="x-about-page-h2-40">
              What you can expect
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

        {/* CTA Footer Block */}
        <div className="x-about-page-div-57">
          <h3 className="x-about-page-h3-58">
            Have something in mind?
          </h3>
          <p className="x-about-page-p-59">
            Tell us what you want to build or improve, and we will reply by email.
          </p>
          <Button href="/contact" variant="forest" size="lg">
            <span>Contact us</span>
            <ArrowUpRight className="x-about-page-arrow-up-right-60" />
          </Button>
        </div>
      </div>
    </div>
  );
}
