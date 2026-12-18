import {useMutation, useQueryClient} from '@tanstack/react-query';
import type {InfiniteData} from '@tanstack/react-query';
import {toast} from 'sonner';
import {deleteReviewAction} from '@/shop/actions/reviews/delete-review.action';
import {REVIEW_ERROR_MESSAGES, ReviewError} from '@/shop/errors/review.error';
import type {ReviewPage} from '@/shop/interfaces/review.interface';

export const useDeleteReview = () => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: deleteReviewAction,
		onSuccess: (_deletedId, reviewId) => {
			// Remove the review from the loaded pages instead of refetching all of
			// them: refetching with saved cursors could repeat or skip items when
			// the deletion shifts content across page boundaries.
			queryClient.setQueryData<InfiniteData<ReviewPage>>(
				['reviews', 'list'],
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
