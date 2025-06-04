import clsx from 'clsx';
import { StarIcon } from '@heroicons/react/24/solid';
import { ReviewsData } from '@/lib/types/Product';
import StarRating from './star-rating';

export function ProductDetailReviews({reviews} : {reviews: ReviewsData[] | null}) {
  return (
    <div className="mt-4">
      <h2 className="sr-only">Reviews</h2>
      <div className="flex items-center">
        <p className="text-sm text-gray-700">
          {reviews ? parseFloat(reviews[0].averageRating).toFixed(1) : 0}
          <span className="sr-only"> out of 5 stars</span>
        </p>
        <div className="ml-1 flex items-center">
          <StarRating rate={reviews ? parseInt(reviews[0].averageRating) : 0.0} />
        </div>
        <div aria-hidden="true" className="ml-4 text-sm text-gray-300">
          ·
        </div>
        {reviews && (
          <div className="ml-4 flex">
            <a
              href="#"
              className="text-sm font-medium text-slate-600 hover:text-slate-500"
            >
              See {reviews?.length > 1 ? 'all' : ''} {reviews?.length} review{reviews?.length > 1 ? 's' : ''}
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
