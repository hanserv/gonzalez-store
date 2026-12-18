import {toReviewError} from '@/shop/errors/review.error';
import type {ReviewStats} from '@/shop/interfaces/review.interface';
import {mapReviewStats} from '@/shop/mappers/review.mapper';
import {supabase} from '@/supabase/supabase';

export const getReviewStatsAction = async (): Promise<ReviewStats> => {
	const {data, error} = await supabase.rpc('get_review_stats').single();

	if (error) throw toReviewError(error);

	return mapReviewStats(data);
};
