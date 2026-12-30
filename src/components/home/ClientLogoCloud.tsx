'use client';
import './ClientLogoCloud.styles.css';

import * as React from 'react';

const partners = [
  { name: 'Y Combinator Alumni', tag: 'YC S23' },
  { name: 'Shopify Plus Partner', tag: 'OFFICIAL' },
  { name: 'Vercel Enterprise', tag: 'VERIFIED' },
  { name: 'AWS Cloud Network', tag: 'ADVANCED' },
  { name: 'Stripe Verified Partner', tag: 'ECOSYSTEM' },
  { name: 'Framer Expert Studio', tag: 'AUTHORIZED' },
];

export default function ClientLogoCloud() {
  return (
    <section className="x-client-logo-cloud-section-1">
      <div className="x-client-logo-cloud-div-2">
        <div className="x-client-logo-cloud-div-3">
          <span className="x-client-logo-cloud-span-4">
            TRUSTED BY AMBITIOUS FOUNDERS &amp; ENGINEERING LEADERS GLOBALLY
          </span>
        </div>

        <div className="x-client-logo-cloud-div-5">
          {partners.map((partner, index) => (
            <div
              key={index}
              className="group x-client-logo-cloud-div-6"
            >
              <span className="x-client-logo-cloud-span-7">
                {partner.name}
              </span>
              <span className="x-client-logo-cloud-span-8">
                {partner.tag}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
