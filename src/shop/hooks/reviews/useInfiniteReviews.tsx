import {useInfiniteQuery} from '@tanstack/react-query';
import {getReviewsPageAction} from '@/shop/actions/reviews/get-reviews-page.action';
import type {
	ReviewCursor,
	ReviewPage,
} from '@/shop/interfaces/review.interface';

export const REVIEWS_LIST_QUERY_KEY = ['reviews', 'list'] as const;

const INITIAL_PAGE_PARAM: ReviewCursor | null = null;

const getReviewsNextPageParam = (lastPage: ReviewPage) =>
	lastPage.nextCursor ?? undefined;

const fetchReviewsPage = ({pageParam}: {pageParam: ReviewCursor | null}) =>
	getReviewsPageAction(pageParam);

export const reviewsListQueryOptions = {
	queryKey: REVIEWS_LIST_QUERY_KEY,
	queryFn: fetchReviewsPage,
	initialPageParam: INITIAL_PAGE_PARAM,
	getNextPageParam: getReviewsNextPageParam,
} as const;

export const useInfiniteReviews = () =>
	useInfiniteQuery(reviewsListQueryOptions);
