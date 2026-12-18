import {Button} from '@/components/ui/button';
import {Skeleton} from '@/components/ui/skeleton';
import {RatingLogos} from '@/shop/components/reviews/RatingLogos';
import type {ReviewStats} from '@/shop/interfaces/review.interface';
import {
	formatAverageRating,
	formatReviewCount,
} from '@/shop/lib/review-format';

const DISTRIBUTION_VALUES = [5, 4, 3, 2, 1] as const;

const SUMMARY_CARD_CLASS =
	'grid gap-6 rounded-2xl bg-white p-6 shadow-xs ring-1 ring-foreground/10 md:grid-cols-[minmax(0,auto)_1fr] md:items-center md:gap-12 md:p-8';

const ReviewSummarySkeleton = () => (
	<div className={SUMMARY_CARD_CLASS}>
		<div className='flex flex-col items-center gap-3 md:items-start'>
			<div className='flex items-center gap-3'>
				<Skeleton className='h-12 w-20' />
				<Skeleton className='h-7 w-40' />
			</div>
			<Skeleton className='h-4 w-24' />
		</div>

		<div className='space-y-2.5'>
			{Array.from({length: 5}).map((_, index) => (
				<div key={index} className='flex items-center gap-3'>
					<Skeleton className='h-3 w-3' />
					<Skeleton className='h-2 flex-1 rounded-full' />
					<Skeleton className='h-3 w-8' />
				</div>
			))}
		</div>
	</div>
);

interface ReviewSummaryProps {
	stats: ReviewStats | undefined;
	isLoading: boolean;
	isError: boolean;
	onRetry: () => void;
}

export const ReviewSummary = ({
	stats,
	isLoading,
	isError,
	onRetry,
}: ReviewSummaryProps) => {
	if (isLoading) return <ReviewSummarySkeleton />;

	if (isError) {
		return (
			<div className='rounded-2xl bg-white p-6 text-center shadow-xs ring-1 ring-foreground/10'>
				<p className='text-sm text-muted-foreground'>
					No pudimos cargar el resumen de reseñas.
				</p>
				<Button
					type='button'
					variant='outline'
					className='mt-3 rounded-full'
					onClick={onRetry}
				>
					Reintentar
				</Button>
			</div>
		);
	}

	if (!stats || stats.reviewCount === 0 || stats.averageRating === null) {
		return null;
	}

	return (
		<div className={SUMMARY_CARD_CLASS}>
			<div className='flex flex-col items-center text-center md:items-start md:text-left'>
				<div className='flex flex-wrap items-center justify-center gap-3 md:justify-start'>
					<p className='text-5xl leading-none font-bold tracking-tight text-neutral-950 tabular-nums'>
						{formatAverageRating(stats.averageRating)}
					</p>
					<RatingLogos
						rating={stats.averageRating}
						logoClassName='h-7'
					/>
				</div>
				<p className='mt-3 text-sm font-medium text-neutral-500'>
					{formatReviewCount(stats.reviewCount)}
				</p>
			</div>

			<div className='space-y-2.5'>
				{DISTRIBUTION_VALUES.map((rating) => {
					const count = stats.distribution[rating];
					const percent =
						stats.reviewCount > 0 ? (count / stats.reviewCount) * 100 : 0;
					const countLabel = `${count} ${count === 1 ? 'reseña' : 'reseñas'}`;

					return (
						<div key={rating} className='flex items-center gap-3'>
							<span
								aria-hidden='true'
								className='w-3 shrink-0 text-right text-xs font-semibold text-neutral-600 tabular-nums'
							>
								{rating}
							</span>
							<div
								aria-hidden='true'
								className='h-2 flex-1 overflow-hidden rounded-full bg-neutral-100'
							>
								<div
									className='h-full rounded-full bg-neutral-950 transition-[width] duration-500'
									style={{width: `${percent}%`}}
								/>
							</div>
							<span
								aria-hidden='true'
								className='w-8 shrink-0 text-right text-xs text-neutral-400 tabular-nums'
							>
								{count}
							</span>
							<span className='sr-only'>
								{`${rating} de 5: ${countLabel}`}
							</span>
						</div>
					);
				})}
			</div>
		</div>
	);
};
