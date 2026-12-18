import {useMutation, useQueryClient} from '@tanstack/react-query';
import {toast} from 'sonner';
import {submitReviewAction} from '@/shop/actions/reviews/submit-review.action';
import {markReviewSubmitted} from '@/shop/lib/review-client';

export const useSubmitReview = () => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: submitReviewAction,
		onSuccess: () => {
			markReviewSubmitted();
			queryClient.invalidateQueries({queryKey: ['reviews', 'stats']});
			// Reload from the first page so the new review leads the list
			// without shifting the cursor boundaries of loaded pages.
			queryClient.resetQueries({queryKey: ['reviews', 'list']});
			toast.success('¡Gracias por tu reseña!');
		},
	});
};
