import {useMemo, useRef, useState} from 'react';
import {Check, Loader2} from 'lucide-react';
import {Button} from '@/components/ui/button';
import {useAuthStore} from '@/auth/stores/auth.store';
import {DeleteReviewDialog} from '@/shop/components/reviews/DeleteReviewDialog';
import {ReviewCard} from '@/shop/components/reviews/ReviewCard';
import {ReviewCardSkeleton} from '@/shop/components/reviews/ReviewCardSkeleton';
import {ReviewFormDialog} from '@/shop/components/reviews/ReviewFormDialog';
import {ReviewSummary} from '@/shop/components/reviews/ReviewSummary';
import {REVIEWS_PAGE_SIZE} from '@/shop/actions/reviews/get-reviews-page.action';
import {useInfiniteReviews} from '@/shop/hooks/reviews/useInfiniteReviews';
import {useReviewStats} from '@/shop/hooks/reviews/useReviewStats';
import type {Review} from '@/shop/interfaces/review.interface';
import {hasSubmittedReview} from '@/shop/lib/review-client';

const SKELETON_CARDS = 3;

export const ReviewsSection = () => {
	const sectionRef = useRef<HTMLElement>(null);
	const authStatus = useAuthStore((state) => state.status);
	const isAuthenticated = authStatus === 'authenticated';
	const isAuthChecking = authStatus === 'checking';

	const {
		data: stats,
		isLoading: isStatsLoading,
		isError: isStatsError,
		refetch: refetchStats,
	} = useReviewStats();

	const {
		data: reviewsData,
		isLoading: isReviewsLoading,
		isError: isReviewsError,
		refetch: refetchReviews,
		fetchNextPage,
		hasNextPage,
		isFetchingNextPage,
		isFetchNextPageError,
	} = useInfiniteReviews();

	const [visiblePageCount, setVisiblePageCount] = useState(1);
	const [announcement, setAnnouncement] = useState('');
	const [reviewToDelete, setReviewToDelete] = useState<Review | null>(null);
	const [hasSubmitted, setHasSubmitted] = useState(() => hasSubmittedReview());

	const pages = useMemo(() => reviewsData?.pages ?? [], [reviewsData]);
	const maxPages = Math.max(pages.length, 1);
	const effectiveVisiblePageCount = Math.min(visiblePageCount, maxPages);

	const visibleReviews = useMemo(
		() =>
			pages
				.slice(0, effectiveVisiblePageCount)
				.flatMap((page) => page.reviews),
		[pages, effectiveVisiblePageCount],
	);

	const totalCount = stats?.reviewCount;
	const isExpanded = visibleReviews.length > REVIEWS_PAGE_SIZE;
	const hasMore =
		effectiveVisiblePageCount < pages.length || Boolean(hasNextPage);

	const handleShowMore = async () => {
		if (isFetchingNextPage) return;

		const beforeCount = visibleReviews.length;

		if (effectiveVisiblePageCount < pages.length) {
			const nextVisibleCount = effectiveVisiblePageCount + 1;
			setVisiblePageCount(nextVisibleCount);

			const afterCount = pages
				.slice(0, nextVisibleCount)
				.flatMap((page) => page.reviews).length;
			const added = afterCount - beforeCount;

			setAnnouncement(
				added === 1
					? 'Se agregó 1 reseña más.'
					: `Se agregaron ${added} reseñas más.`,
			);
			return;
		}

		const result = await fetchNextPage();

		if (result.isError || !result.data) return;

		const nextVisibleCount = Math.min(
			effectiveVisiblePageCount + 1,
			result.data.pages.length,
		);
		setVisiblePageCount(nextVisibleCount);

		const afterCount = result.data.pages
			.slice(0, nextVisibleCount)
			.flatMap((page) => page.reviews).length;
		const added = afterCount - beforeCount;

		if (added > 0) {
			setAnnouncement(
				added === 1
					? 'Se agregó 1 reseña más.'
					: `Se agregaron ${added} reseñas más.`,
			);
		}
	};

	const handleShowLess = () => {
		setVisiblePageCount(1);
		setAnnouncement('Se muestran las primeras 6 reseñas.');

		const prefersReducedMotion = window.matchMedia(
			'(prefers-reduced-motion: reduce)',
		).matches;

		sectionRef.current?.scrollIntoView({
			behavior: prefersReducedMotion ? 'auto' : 'smooth',
			block: 'start',
		});
	};

	const showWriteAction = !isAuthenticated && !isAuthChecking;

	return (
		<section
			id='resenas'
			ref={sectionRef}
			aria-labelledby='resenas-title'
			className='scroll-mt-24 bg-white px-6 py-16 md:py-20'
		>
			<div className='mx-auto max-w-6xl'>
				<header className='mb-8 text-center md:mb-10'>
					<p className='text-xs font-semibold tracking-[0.22em] text-gonzalez-red uppercase'>
						Lo que dicen nuestros clientes
					</p>
					<h2
						id='resenas-title'
						className='mt-3 text-3xl font-bold text-neutral-950 md:text-4xl'
					>
						Reseñas
					</h2>
				</header>

				<div className='space-y-8'>
					<ReviewSummary
						stats={stats}
						isLoading={isStatsLoading}
						isError={isStatsError}
						onRetry={() => refetchStats()}
					/>

					{showWriteAction && (
						<div className='flex justify-center'>
							{hasSubmitted ? (
								<p className='inline-flex items-center gap-2 text-sm font-medium text-neutral-600'>
									<span className='inline-flex size-6 items-center justify-center rounded-full bg-neutral-950/10 text-neutral-950'>
										<Check className='size-3.5' strokeWidth={3} />
									</span>
									Ya dejaste tu reseña
								</p>
							) : (
								<ReviewFormDialog
									onSubmitted={() => setHasSubmitted(true)}
								/>
							)}
						</div>
					)}

					{isReviewsLoading && (
						<div className='grid gap-5 md:grid-cols-2 lg:grid-cols-3'>
							{Array.from({length: SKELETON_CARDS}).map((_, index) => (
								<ReviewCardSkeleton key={index} />
							))}
						</div>
					)}

					{!isReviewsLoading && isReviewsError && !reviewsData && (
						<div className='flex flex-col items-center gap-3 rounded-2xl bg-white px-6 py-10 text-center shadow-xs ring-1 ring-foreground/10'>
							<p className='text-sm text-muted-foreground'>
								No pudimos cargar las reseñas.
							</p>
							<Button
								type='button'
								variant='outline'
								className='rounded-full'
								onClick={() => refetchReviews()}
							>
								Reintentar
							</Button>
						</div>
					)}

					{!isReviewsLoading &&
						!isReviewsError &&
						visibleReviews.length === 0 && (
							<div className='rounded-2xl bg-white px-6 py-10 text-center shadow-xs ring-1 ring-foreground/10'>
								<p className='text-sm text-muted-foreground'>
									Aún no hay reseñas. Sé el primero en opinar.
								</p>
							</div>
						)}

					{!isReviewsLoading && visibleReviews.length > 0 && (
						<div>
							<div className='grid gap-5 md:grid-cols-2 lg:grid-cols-3'>
								{visibleReviews.map((review) => (
									<ReviewCard
										key={review.id}
										review={review}
										canDelete={isAuthenticated}
										onDelete={setReviewToDelete}
									/>
								))}

								{isFetchingNextPage &&
									Array.from({length: SKELETON_CARDS}).map((_, index) => (
										<ReviewCardSkeleton key={`skeleton-${index}`} />
									))}
							</div>

							{isFetchNextPageError && (
								<div className='mt-6 flex flex-col items-center gap-2 text-center'>
									<p className='text-sm text-muted-foreground'>
										No pudimos cargar más reseñas.
									</p>
									<Button
										type='button'
										variant='outline'
										size='sm'
										className='rounded-full'
										onClick={() => void handleShowMore()}
									>
										Reintentar
									</Button>
								</div>
							)}

							{(hasMore || isExpanded) && (
								<div className='mt-8 flex flex-col items-center gap-3'>
									<div className='flex flex-wrap items-center justify-center gap-x-5 gap-y-3'>
										{hasMore && (
											<>
												<Button
													type='button'
													variant='outline'
													className='rounded-full px-5'
													onClick={() => void handleShowMore()}
													disabled={isFetchingNextPage}
												>
													{isFetchingNextPage && (
														<Loader2 className='animate-spin' />
													)}
													Ver más reseñas
												</Button>
												<span className='text-sm text-neutral-500 tabular-nums'>
													Mostrando {visibleReviews.length}
													{totalCount != null ? ` de ${totalCount}` : ''}
												</span>
											</>
										)}

										{isExpanded && (
											<Button
												type='button'
												variant='ghost'
												className='rounded-full px-5'
												onClick={handleShowLess}
											>
												Mostrar menos
											</Button>
										)}
									</div>

									<p aria-live='polite' className='sr-only'>
										{announcement}
									</p>
								</div>
							)}
						</div>
					)}
				</div>
			</div>

			<DeleteReviewDialog
				review={reviewToDelete}
				onClose={() => setReviewToDelete(null)}
			/>
		</section>
	);
};
