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
            Ready To Launch Your Digital <br className="x-ctasection-br-8" />
            Marketing Project?
          </h2>

          {/* Subtitle */}
          <p className="x-ctasection-p-9">
            Ready to launch your digital marketing project? Let us craft strategies that drive results and growth.
          </p>

          {/* Centered Dark Green Pill Button with Mail Icon */}
          <div className="x-ctasection-div-10">
            <Link
              href="/contact"
              className="x-ctasection-link-11"
            >
              <Mail className="x-ctasection-mail-12" />
              <span>Lets&apos; Talk</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
