import {Trash2} from 'lucide-react';
import {RatingLogos} from '@/shop/components/reviews/RatingLogos';
import type {Review} from '@/shop/interfaces/review.interface';
import {formatRelativeDate} from '@/shop/lib/review-format';

interface ReviewCardProps {
	review: Review;
	canDelete?: boolean;
	onDelete?: (review: Review) => void;
}

export const ReviewCard = ({
	review,
	canDelete = false,
	onDelete,
}: ReviewCardProps) => (
	<article className='flex h-full flex-col rounded-2xl bg-white p-5 shadow-xs ring-1 ring-foreground/10'>
		<div className='flex items-start justify-between gap-3'>
			<RatingLogos rating={review.rating} logoClassName='h-5' />

			{canDelete && (
				<button
					type='button'
					onClick={() => onDelete?.(review)}
					aria-label={`Eliminar reseña de ${review.authorName}`}
					className='-mt-1 -mr-1 inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full text-red-600 transition-colors hover:bg-red-50 focus-visible:ring-2 focus-visible:ring-red-600 focus-visible:ring-offset-2 focus-visible:outline-none'
				>
					<Trash2 className='size-4' />
				</button>
			)}
		</div>

		<p className='mt-3 text-sm font-semibold text-neutral-900'>
			{review.authorName}
		</p>

		<time
			dateTime={review.createdAt}
			className='mt-0.5 block text-xs text-neutral-500'
		>
			{formatRelativeDate(review.createdAt)}
		</time>

		{review.comment && (
			<p className='mt-3 text-sm leading-relaxed break-words text-neutral-700'>
				{review.comment}
			</p>
		)}
	</article>
);
