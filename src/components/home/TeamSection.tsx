'use client';
import './TeamSection.styles.css';

import * as React from 'react';
import Link from 'next/link';

export default function TeamSection() {
  const team = [
    {
      name: 'Jordan Abigail',
      role: 'Senior UI/UX Designer',
      initials: 'JA',
      bg: 'x-team-section-bg-1',
    },
    {
      name: 'Marcus Horizon',
      role: 'Senior Full Stack Lead',
      initials: 'MH',
      bg: 'x-team-section-bg-2',
    },
    {
      name: 'Ahmad Jalaludin',
      role: 'Software Architect',
      initials: 'AJ',
      bg: 'x-team-section-bg-3',
    },
    {
      name: 'Jimmy Sullivan',
      role: 'Product Lead',
      initials: 'JS',
      bg: 'x-team-section-bg-4',
    },
  ];

  return (
    <section className="x-team-section-section-5">
      <div className="x-team-section-div-6">
        {/* Header Row */}
        <div className="x-team-section-div-7">
          <div className="x-team-section-div-8">
            <div className="x-team-section-div-9">
              <span className="x-team-section-span-10" />
              <span className="x-team-section-span-11">Our Team</span>
            </div>
            <h2 className="x-team-section-h2-12">
              Our Best Designers & Engineers
            </h2>
          </div>
          <div>
            <Link
              href="/about"
              className="x-team-section-link-13"
            >
              View more
            </Link>
          </div>
        </div>

        {/* 4-Column Designers Grid */}
        <div className="x-team-section-div-14">
          {team.map((member, idx) => (
            <div
              key={idx}
              className="group x-team-section-div-15"
            >
              {/* Portrait Container */}
              <div
                className={`x-team-section-div-16 ${member.bg} x-team-section-div-17`}
              >
                <span>{member.initials}</span>
              </div>

              <h3 className="x-team-section-h3-18">
                {member.name}
              </h3>
              <p className="x-team-section-p-19">
                {member.role}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
