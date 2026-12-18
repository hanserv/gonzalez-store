import {useInfiniteQuery} from '@tanstack/react-query';
import {getReviewsPageAction} from '@/shop/actions/reviews/get-reviews-page.action';
import type {ReviewCursor} from '@/shop/interfaces/review.interface';

export const useInfiniteReviews = () =>
	useInfiniteQuery({
		queryKey: ['reviews', 'list'],
		queryFn: ({pageParam}) => getReviewsPageAction(pageParam),
		initialPageParam: null as ReviewCursor | null,
		getNextPageParam: (lastPage) => lastPage.nextCursor ?? undefined,
	});
