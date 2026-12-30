import './not-found.styles.css';
import Link from 'next/link';
import { Home, Briefcase, FolderGit2, Mail } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { NotFoundAnimation } from '@/components/404/NotFoundAnimation';

export const metadata = {
  title: 'Page Not Found (404) | Qubtic',
  description: 'The page you are looking for does not exist or has been moved.',
};

export default function NotFound() {
  return (
    <div className="x-not-found-div-1">
      {/* Ambient background glow elements */}
      <div className="x-not-found-div-2" />
      <div className="x-not-found-div-3" />

      <div className="x-not-found-div-4">
        <div className="x-not-found-div-5">
          {/* Lottie Animation Column */}
          <div className="x-not-found-div-6">
            <div className="x-not-found-div-7">
              <div className="x-not-found-div-8" />
              <NotFoundAnimation />
            </div>
          </div>

          {/* Content Column */}
          <div className="x-not-found-div-9">
            <div className="x-not-found-div-10">
              <span className="x-not-found-span-11" />
              Error 404 - Page Not Found
            </div>

            <h1 className="x-not-found-h1-12">
              Looks like you&apos;ve skated off the map.
            </h1>

            <p className="x-not-found-p-13">
              The page you are looking for might have been moved, renamed, or never existed on Qubtic. Let&apos;s get you back on track!
            </p>

            {/* Main CTA buttons */}
            <div className="x-not-found-div-14">
              <Button href="/" variant="forest" size="lg" className="group x-not-found-button-15">
                <Home className="x-not-found-home-16" />
                <span>Return to Homepage</span>
              </Button>
              <Button href="/portfolio" variant="outline" size="lg">
                <FolderGit2 className="x-not-found-folder-git2-17" />
                <span>View Our Work</span>
              </Button>
            </div>

            {/* Quick Links Section */}
            <div className="x-not-found-div-18">
              <span className="x-not-found-span-19">
                Or jump directly to:
              </span>
              <div className="x-not-found-div-20">
                <Link
                  href="/services"
                  className="x-not-found-link-21"
                >
                  <Briefcase className="x-not-found-briefcase-22" />
                  <span>Services</span>
                </Link>
                <Link
                  href="/about"
                  className="x-not-found-link-21"
                >
                  <Home className="x-not-found-briefcase-22" />
                  <span>About Us</span>
                </Link>
                <Link
                  href="/contact"
                  className="x-not-found-link-23"
                >
                  <Mail className="x-not-found-briefcase-22" />
                  <span>Contact</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
