'use client';
import './CTASection.styles.css';

import * as React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Mail } from 'lucide-react';

export default function CTASection() {
  return (
    <section className="x-ctasection-section-1">
      {/* Ambient Wave Graphic Texture Background (Same as Footer) */}
      <div className="x-ctasection-div-2">
        <Image
          src="/images/footer-bg.jpg"
          alt="CTA Background Texture"
          fill
          priority
          className="x-ctasection-image-3"
          sizes="100vw"
        />
        <div className="x-ctasection-div-4" />
      </div>

      <div className="x-ctasection-div-5">
        {/* White Rounded CTA Card - Matches Image 1 */}
        <div className="x-ctasection-div-6">
          {/* Main Heading */}
          <h2 className="x-ctasection-h2-7">
            Have a project <br className="x-ctasection-br-8" />
            in mind?
          </h2>

          {/* Subtitle */}
          <p className="x-ctasection-p-9">
            Tell us what you need. We will suggest a clear next step.
          </p>

          {/* Centered Dark Green Pill Button with Mail Icon */}
          <div className="x-ctasection-div-10">
            <Link
              href="/contact"
              className="x-ctasection-link-11"
            >
              <Mail className="x-ctasection-mail-12" />
              <span>Let&apos;s talk</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
