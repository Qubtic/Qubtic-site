import './TestimonialCard.styles.css';
import * as React from 'react';
import { Star } from 'lucide-react';
import Image from 'next/image';
import { cn } from '@/lib/utils';

export interface TestimonialCardProps extends React.HTMLAttributes<HTMLDivElement> {
  quote: string;
  author: string;
  role: string;
  company: string;
  rating: number;
  avatarUrl?: string;
}

export function TestimonialCard({
  quote,
  author,
  role,
  company,
  rating,
  avatarUrl,
  className,
  ...props
}: TestimonialCardProps) {
  return (
    <div
      className={cn(
        'x-testimonial-card-div-1',
        className
      )}
      {...props}
    >
      <div className="x-testimonial-card-div-2">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={cn(
              'x-testimonial-card-star-3',
              i < rating ? 'x-testimonial-card-star-4' : 'x-testimonial-card-star-5'
            )}
          />
        ))}
      </div>
      <blockquote className="x-testimonial-card-blockquote-6">
        &ldquo;{quote}&rdquo;
      </blockquote>
      <div className="x-testimonial-card-div-7">
        {avatarUrl ? (
          <Image
            src={avatarUrl}
            alt={author}
            width={48}
            height={48}
            className="x-testimonial-card-image-8"
          />
        ) : (
          <div className="x-testimonial-card-div-9">
            {author.charAt(0)}
          </div>
        )}
        <div>
          <div className="x-testimonial-card-div-10">{author}</div>
          <div className="x-testimonial-card-div-11">
            {role} at {company}
          </div>
        </div>
      </div>
    </div>
  );
}
