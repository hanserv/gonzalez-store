import {useMutation, useQueryClient} from '@tanstack/react-query';
import type {InfiniteData} from '@tanstack/react-query';
import {toast} from 'sonner';
import {deleteReviewAction} from '@/shop/actions/reviews/delete-review.action';
import {REVIEW_ERROR_MESSAGES, ReviewError} from '@/shop/errors/review.error';
import {
	REVIEWS_LIST_QUERY_KEY,
	reviewsListQueryOptions,
} from '@/shop/hooks/reviews/useInfiniteReviews';
import type {ReviewPage} from '@/shop/interfaces/review.interface';

export const useDeleteReview = () => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: deleteReviewAction,
		onSuccess: (_deletedId, reviewId) => {
			const cachedList = queryClient.getQueryData<InfiniteData<ReviewPage>>(
				REVIEWS_LIST_QUERY_KEY,
			);
			const loadedPageCount = Math.max(cachedList?.pages.length ?? 1, 1);

			// Remove the review right away so the list responds immediately.
			queryClient.setQueryData<InfiniteData<ReviewPage>>(
				REVIEWS_LIST_QUERY_KEY,
				(current) => {
					if (!current) return current;

					return {
						...current,
						pages: current.pages.map((page) => ({
							...page,
							reviews: page.reviews.filter((review) => review.id !== reviewId),
						})),
					};
				},
			);

			// Refetch the loaded pages from the first page with fresh cursors so
			// hidden reviews move up to fill the gap. Reusing old page cursors
			// could repeat or skip items when content shifts across boundaries.
			void queryClient.fetchInfiniteQuery({
				...reviewsListQueryOptions,
				pages: loadedPageCount,
				staleTime: 0,
			});

			queryClient.invalidateQueries({queryKey: ['reviews', 'stats']});
			toast.success('Reseña eliminada');
		},
		onError: (error) => {
			toast.error(
				error instanceof ReviewError
					? REVIEW_ERROR_MESSAGES[error.code]
					: 'No se pudo eliminar la reseña.',
			);
		},
	});
};
