'use client';

import { useMemo, useRef, useState, type KeyboardEvent } from 'react';
import {
  googleProfileUrls,
  reviewData,
  reviewSummary,
  type GuestReview,
  type ReviewCategory
} from '@/data/reviews';
import styles from './guest-review.module.css';

type RatingFilter = 'all' | '1' | '2' | '3' | '4' | '5';
type ReviewSort = 'newest' | 'highest' | 'lowest';

const categories: { id: ReviewCategory; label: string }[] = [
  { id: 'hotel', label: 'Hotel Reviews' },
  { id: 'restaurant', label: 'Restaurant Reviews' }
];

function StarRating({ rating, label }: { rating: number; label?: string }) {
  return (
    <span className={styles.stars} role="img" aria-label={label ?? `${rating} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, index) => (
        <span key={index} aria-hidden="true" className={index < rating ? styles.starFilled : styles.starEmpty}>
          {index < rating ? '★' : '☆'}
        </span>
      ))}
    </span>
  );
}

function ReviewCard({ review }: { review: GuestReview }) {
  const dateLabel = new Intl.DateTimeFormat('en', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC'
  }).format(new Date(`${review.date}T00:00:00Z`));

  return (
    <article className={styles.reviewCard}>
      <header className={styles.reviewCardHeader}>
        <div className={styles.guest}>
          <span className={styles.avatar} aria-hidden="true">{review.initials}</span>
          <div>
            <h3>{review.guestName}</h3>
            <time dateTime={review.date}>{dateLabel}</time>
          </div>
        </div>
        <span className={styles.sourceBadge}>{review.source === 'google' ? 'Google' : 'Demo Review'}</span>
      </header>
      <StarRating rating={review.rating} />
      <h4>{review.title}</h4>
      <p>{review.comment}</p>
    </article>
  );
}

export function ReviewFeed() {
  const [category, setCategory] = useState<ReviewCategory>('hotel');
  const [sortBy, setSortBy] = useState<ReviewSort>('newest');
  const [ratingFilter, setRatingFilter] = useState<RatingFilter>('all');
  const [visibleCount, setVisibleCount] = useState(3);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const filteredReviews = useMemo(() => {
    const filtered = reviewData[category].filter(review => ratingFilter === 'all' || review.rating === Number(ratingFilter));
    return [...filtered].sort((first, second) => {
      if (sortBy === 'highest') return second.rating - first.rating || second.date.localeCompare(first.date);
      if (sortBy === 'lowest') return first.rating - second.rating || second.date.localeCompare(first.date);
      return second.date.localeCompare(first.date);
    });
  }, [category, ratingFilter, sortBy]);

  const selectCategory = (nextCategory: ReviewCategory) => {
    setCategory(nextCategory);
    setVisibleCount(3);
    setRatingFilter('all');
  };

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, currentIndex: number) => {
    let nextIndex: number | undefined;
    if (event.key === 'ArrowRight') nextIndex = (currentIndex + 1) % categories.length;
    if (event.key === 'ArrowLeft') nextIndex = (currentIndex - 1 + categories.length) % categories.length;
    if (event.key === 'Home') nextIndex = 0;
    if (event.key === 'End') nextIndex = categories.length - 1;
    if (nextIndex === undefined) return;

    event.preventDefault();
    const nextCategory = categories[nextIndex].id;
    selectCategory(nextCategory);
    tabRefs.current[nextIndex]?.focus();
  };

  const profileUrl = googleProfileUrls[category];

  return (
    <div className={styles.content}>
      <section className={styles.summary} aria-labelledby="review-summary-title">
        <div className={styles.ratingOverview}>
          <span className={styles.sectionEyebrow}>A demonstration snapshot</span>
          <h2 id="review-summary-title">A warm welcome, shared</h2>
          <div className={styles.ratingLine}>
            <span className={styles.ratingValue}>{reviewSummary.rating}</span>
            <div>
              <span className={styles.ratingOutOf}>/ 5.0</span>
              <StarRating rating={5} label={`${reviewSummary.rating} out of 5 stars`} />
            </div>
          </div>
          <p className={styles.reviewTotal}>{reviewSummary.totalReviews} sample reviews</p>
          <p className={styles.demoNotice}>All ratings and reviews on this page are dummy demonstration content, not verified guest feedback.</p>
        </div>
        <div className={styles.distribution} role="group" aria-label="Dummy review rating distribution">
          <span className={styles.sectionEyebrow}>Sample rating distribution</span>
          {reviewSummary.distribution.map(item => (
            <div className={styles.distributionRow} key={item.stars}>
              <span>{item.stars} {item.stars === 1 ? 'star' : 'stars'}</span>
              <div
                className={styles.progressTrack}
                role="img"
                aria-label={`${item.stars} stars: ${item.percentage}% sample share`}
              >
                <span style={{ width: `${item.percentage}%` }} />
              </div>
              <span>{item.percentage}%</span>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.reviewsSection} aria-labelledby="reviews-title">
        <div className={styles.reviewsHeading}>
          <div>
            <span className={styles.sectionEyebrow}>Notes from a stay</span>
            <h2 id="reviews-title">Reviews &amp; impressions</h2>
          </div>
          <div className={styles.googleAction}>
            {profileUrl ? (
              <a href={profileUrl} target="_blank" rel="noopener noreferrer" className={styles.googleButton}>
                <span className={styles.googleMark} aria-hidden="true">G</span>
                View on Google
              </a>
            ) : (
              <button type="button" className={styles.googleButton} disabled>
                <span className={styles.googleMark} aria-hidden="true">G</span>
                View on Google
              </button>
            )}
            <span>{profileUrl ? 'Google profile link configured' : 'Demo only · profile link not configured'}</span>
          </div>
        </div>

        <div className={styles.reviewTabs} role="tablist" aria-label="Review category">
          {categories.map((item, index) => (
            <button
              type="button"
              key={item.id}
              ref={element => { tabRefs.current[index] = element; }}
              id={`${item.id}-reviews-tab`}
              role="tab"
              aria-selected={category === item.id}
              aria-controls="review-list-panel"
              tabIndex={category === item.id ? 0 : -1}
              className={category === item.id ? styles.activeTab : ''}
              onClick={() => selectCategory(item.id)}
              onKeyDown={event => handleTabKeyDown(event, index)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div
          id="review-list-panel"
          className={styles.reviewPanel}
          role="tabpanel"
          aria-labelledby={`${category}-reviews-tab`}
          tabIndex={0}
        >
          <div className={styles.reviewTools}>
            <p aria-live="polite">
              Showing {Math.min(visibleCount, filteredReviews.length)} of {filteredReviews.length} demo reviews
            </p>
            <div className={styles.filters}>
              <label>
                Rating
                <select value={ratingFilter} onChange={event => { setRatingFilter(event.target.value as RatingFilter); setVisibleCount(3); }}>
                  <option value="all">All ratings</option>
                  {[5, 4, 3, 2, 1].map(rating => <option key={rating} value={rating}>{rating} stars</option>)}
                </select>
              </label>
              <label>
                Sort by
                <select value={sortBy} onChange={event => setSortBy(event.target.value as ReviewSort)}>
                  <option value="newest">Newest first</option>
                  <option value="highest">Highest rated</option>
                  <option value="lowest">Lowest rated</option>
                </select>
              </label>
            </div>
          </div>

          {filteredReviews.length > 0 ? (
            <div className={styles.reviewGrid}>
              {filteredReviews.slice(0, visibleCount).map(review => <ReviewCard key={review.id} review={review} />)}
            </div>
          ) : (
            <div className={styles.emptyState}>
              <span aria-hidden="true">☆</span>
              <h3>No matching demo reviews</h3>
              <p>Try selecting a different rating to see more sample feedback.</p>
            </div>
          )}

          {visibleCount < filteredReviews.length && (
            <button className={styles.loadMore} type="button" onClick={() => setVisibleCount(count => count + 3)}>
              Load More Reviews
            </button>
          )}
        </div>
      </section>
    </div>
  );
}
