import {toReviewError} from '@/shop/errors/review.error';
import type {ReviewCursor, ReviewPage} from '@/shop/interfaces/review.interface';
import {mapReview} from '@/shop/mappers/review.mapper';
import {supabase} from '@/supabase/supabase';

export const REVIEWS_PAGE_SIZE = 6;

export const getReviewsPageAction = async (
	cursor?: ReviewCursor | null,
): Promise<ReviewPage> => {
	const baseQuery = supabase
		.from('reviews')
		.select('id,author_name,rating,comment,created_at');

	const filteredQuery = cursor
		? baseQuery.or(
				`created_at.lt.${cursor.createdAt},and(created_at.eq.${cursor.createdAt},id.lt.${cursor.id})`,
			)
		: baseQuery;

	// Fetch one extra row to know whether another page exists.
	const {data, error} = await filteredQuery
		.order('created_at', {ascending: false})
		.order('id', {ascending: false})
		.limit(REVIEWS_PAGE_SIZE + 1);

	if (error) throw toReviewError(error);

	const hasMore = data.length > REVIEWS_PAGE_SIZE;
	const rows = hasMore ? data.slice(0, REVIEWS_PAGE_SIZE) : data;
	const lastRow = rows[rows.length - 1];

	return {
		reviews: rows.map(mapReview),
		nextCursor:
			hasMore && lastRow
				? {createdAt: lastRow.created_at, id: lastRow.id}
				: null,
	};
};
