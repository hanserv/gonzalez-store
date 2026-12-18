import {toReviewError} from '@/shop/errors/review.error';
import type {ReviewInput} from '@/shop/interfaces/review.interface';
import {getReviewClientId} from '@/shop/lib/review-client';
import {prepareReviewForSubmit} from '@/shop/mappers/review.mapper';
import {supabase} from '@/supabase/supabase';

export const submitReviewAction = async (
	input: ReviewInput,
): Promise<string | null> => {
	const {data, error} = await supabase.rpc(
		'submit_review',
		prepareReviewForSubmit(input, getReviewClientId()),
	);

	if (error) throw toReviewError(error);

	return data;
};
