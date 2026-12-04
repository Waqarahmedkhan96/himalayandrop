import WallReviews from '@/components/WallReviews';
import { getReviews } from '@/lib/reviews';
import { pageMeta } from '@/lib/seo';
import Im8Reviews from '@/components/Im8Reviews';

export const meta = (lang) => pageMeta('reviews', lang, '/reviews/');

// No review schema is added while reviews are samples: publishing invented
// ratings to search engines is against Google's rules and EU law.
export default function ReviewsView({ lang }) {
  const reviews = getReviews(lang);
  return (
    <>
      <div className="v-im8"><Im8Reviews reviews={reviews} /></div>
      <div className="v-classic"><WallReviews reviews={reviews} /></div>
    </>
  );
}
