'use client';
import './FrameDropBlogArticle.styles.css';

import * as React from 'react';
import Link from 'next/link';
import { 
  Clock, 
  User, 
  ArrowUpRight 
} from 'lucide-react';

interface FrameDropBlogArticleProps {
  onInstallClick?: () => void;
}

export function FrameDropBlogArticle({ onInstallClick }: FrameDropBlogArticleProps) {
  return (
    <article id="engineering-story" className="x-frame-drop-blog-article-article-1">
      <div className="x-frame-drop-blog-article-div-2">
        
        {/* Article Meta Header */}
        <div className="x-frame-drop-blog-article-div-3">
          <div className="x-frame-drop-blog-article-div-4">
            <span className="x-frame-drop-blog-article-span-5">
              <User className="x-frame-drop-blog-article-user-6" />
              By Qubtic Technologies Team
            </span>
            <span>•</span>
            <span className="x-frame-drop-blog-article-span-7">
              <Clock className="x-frame-drop-blog-article-user-6" />
              Reading Time: 3 min
            </span>
            <span>•</span>
            <span className="x-frame-drop-blog-article-span-8">
              Engineering Deep-Dive
            </span>
          </div>

          <h2 className="x-frame-drop-blog-article-h2-9">
            Introducing Frame Drop: Bringing Engineering Precision to the Framer Canvas
          </h2>
        </div>

        {/* Editorial Body Content */}
        <div className="x-frame-drop-blog-article-div-10">
          
          <p className="x-frame-drop-blog-article-p-11">
            At Qubtic Technologies, our mission has always been to bridge the gap between world-class product design and robust engineering infrastructure.
          </p>

          <p>
            When designing for the web in tools like Framer, teams often run into a recurring challenge: rebuilding standard UI patterns from scratch, maintaining consistent accessibility standards, and ensuring design token harmony across multiple breakpoints.
          </p>

          <div className="x-frame-drop-blog-article-div-12">
            <h3 className="x-frame-drop-blog-article-h3-13">
              Why We Built Frame Drop
            </h3>
            <p className="x-frame-drop-blog-article-p-14">
              We built <strong className="x-frame-drop-blog-article-strong-15">Frame Drop</strong> to give founders, freelancers, and enterprise design teams an unfair speed advantage:
            </p>

            <div className="x-frame-drop-blog-article-div-16">
              {/* Point 1 */}
              <div className="x-frame-drop-blog-article-div-17">
                <div className="x-frame-drop-blog-article-div-18">
                  01
                </div>
                <div>
                  <h4 className="x-frame-drop-blog-article-h4-19">
                    No generic templates
                  </h4>
                  <p className="x-frame-drop-blog-article-p-20">
                    Instead of rigid full-site templates that take days to customize, Frame Drop provides modular, hyper-flexible sections that drop in cleanly alongside your existing canvas work.
                  </p>
                </div>
              </div>

              {/* Point 2 */}
              <div className="x-frame-drop-blog-article-div-17">
                <div className="x-frame-drop-blog-article-div-18">
                  02
                </div>
                <div>
                  <h4 className="x-frame-drop-blog-article-h4-19">
                    Engineered with accessibility first
                  </h4>
                  <p className="x-frame-drop-blog-article-p-20">
                    Aesthetics shouldn&apos;t sacrifice usability. Frame Drop features an integrated preflight engine checking WCAG AA compliance, text contrasts, and touch targets in real time.
                  </p>
                </div>
              </div>

              {/* Point 3 */}
              <div className="x-frame-drop-blog-article-div-17">
                <div className="x-frame-drop-blog-article-div-18">
                  03
                </div>
                <div>
                  <h4 className="x-frame-drop-blog-article-h4-19">
                    True token harmony
                  </h4>
                  <p className="x-frame-drop-blog-article-p-20">
                    Your brand isn&apos;t static. Custom font pickers, border radii, and color overrides propagate instantaneously to all inserted components.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h3 className="x-frame-drop-blog-article-h3-21">
              Start Building with Frame Drop
            </h3>
            <p className="x-frame-drop-blog-article-p-22">
              Frame Drop is available directly inside the Framer Plugin Marketplace. Start free with essential components or unlock Frame Drop Pro for unlimited access to the entire design kit.
            </p>

            <div className="x-frame-drop-blog-article-div-23">
              <button
                type="button"
                onClick={onInstallClick}
                className="x-frame-drop-blog-article-button-24"
              >
                <span>Launch Frame Drop in Framer</span>
                <ArrowUpRight className="x-frame-drop-blog-article-arrow-up-right-25" />
              </button>

              <Link
                href="#catalog"
                className="x-frame-drop-blog-article-link-26"
              >
                <span>View Component Catalog</span>
              </Link>
            </div>
          </div>

        </div>

      </div>
    </article>
  );
}
