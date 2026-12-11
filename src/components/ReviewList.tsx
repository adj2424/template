import { QuotesIcon } from "@phosphor-icons/react/dist/ssr/Quotes";
import type { Review } from "@/content/types";

export function ReviewList({ reviews }: { reviews: Review[] }) {
  return (
    <ul className="grid gap-6 md:grid-cols-3">
      {reviews.map((review) => (
        <li key={review.author}>
          <figure className="flex h-full flex-col rounded-2xl bg-card p-7 text-foreground">
            <QuotesIcon
              aria-hidden="true"
              size={32}
              weight="fill"
              className="text-accent"
            />
            <blockquote className="mt-4 flex-1 text-lg leading-relaxed">
              <p>{review.quote}</p>
            </blockquote>
            <figcaption className="mt-6 border-t border-border pt-4">
              <span className="block font-semibold">{review.author}</span>
              <span className="text-sm text-muted-foreground">
                {review.context}
              </span>
            </figcaption>
          </figure>
        </li>
      ))}
    </ul>
  );
}
