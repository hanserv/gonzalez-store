import {ReviewError, toReviewError} from '@/shop/errors/review.error';
import {supabase} from '@/supabase/supabase';

export const deleteReviewAction = async (id: string): Promise<string> => {
	const {data, error} = await supabase
		.from('reviews')
		.delete()
		.eq('id', id)
		.select('id');

	if (error) throw toReviewError(error);

	// If the id does not exist or RLS blocks it, Supabase returns 0 rows.
	if (data.length === 0) throw new ReviewError('not_found');

	return data[0].id;
};
